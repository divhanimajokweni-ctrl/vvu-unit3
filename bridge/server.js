// ~/vvu-bridge/server.js
// VVU Append-Only Ledger — Bridge Server
// Spec: RFC 8785 JCS, Ed25519, RFC 3161 anchoring
// Run: node server.js

import { WebSocketServer } from 'ws'
import chokidar from 'chokidar'
import { readFileSync, writeFileSync, existsSync, mkdirSync, chmodSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import {
  generateKeyPairSync, createPrivateKey, createPublicKey,
  sign, createHash, randomBytes
} from 'crypto'
import { execSync } from 'child_process'
import canonicalize from 'canonicalize'
import { parse } from 'csv-parse/sync'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PORT = 8765
const WATCH_DIR = join(__dirname, 'incoming')
const CHAIN_FILE = join(__dirname, 'chain.json')
const IDENTITY_FILE = join(__dirname, 'identity.json')
const COUNTER_FILE = join(__dirname, 'counter.json')

// ─── CONSTANTS (must match verify-chain.js) ───
const DOMAIN_SOURCE = 'VVU-SOURCE-v1'
const DOMAIN_CHAIN  = 'VVU-CHAIN-v1'
const GENESIS = createHash('sha256')
  .update(DOMAIN_CHAIN + 'GENESIS')
  .digest('hex')

// ─── IDENTITY (generated once, persisted, chmod 600) ───
let identity
if (existsSync(IDENTITY_FILE)) {
  identity = JSON.parse(readFileSync(IDENTITY_FILE, 'utf8'))
} else {
  const { publicKey, privateKey } = generateKeyPairSync('ed25519')
  identity = {
    deviceId: createHash('sha256')
      .update(publicKey.export({ type: 'spki', format: 'der' }))
      .digest('hex').slice(0, 16),
    publicKey: publicKey.export({ type: 'spki', format: 'der' }).toString('base64'),
    privateKey: privateKey.export({ type: 'pkcs8', format: 'der' }).toString('base64')
  }
  writeFileSync(IDENTITY_FILE, JSON.stringify(identity, null, 2))
  chmodSync(IDENTITY_FILE, 0o600) // owner read/write only
  console.log(`[IDENTITY] Generated. Device ID: ${identity.deviceId}`)
}

// Load private key ONCE (not per-call)
const privateKey = createPrivateKey({
  key: Buffer.from(identity.privateKey, 'base64'),
  format: 'der',
  type: 'pkcs8'
})

const publicKey = createPublicKey({
  key: Buffer.from(identity.publicKey, 'base64'),
  format: 'der',
  type: 'spki'
})

// ─── MONOTONIC COUNTER (separate file, signed) ───
function loadCounter() {
  if (existsSync(COUNTER_FILE)) {
    return JSON.parse(readFileSync(COUNTER_FILE, 'utf8'))
  }
  return { last_seq: -1, last_anchored_at: null }
}

function saveCounter(counter) {
  // Sign the counter state
  const canonical = canonicalize(counter)
  const sig = sign(null, Buffer.from(canonical, 'utf8'), privateKey).toString('base64')
  writeFileSync(COUNTER_FILE, JSON.stringify({ ...counter, signature: sig }, null, 2))
  chmodSync(COUNTER_FILE, 0o600)
}

// ─── CHAIN OPERATIONS ───
function loadChain() {
  if (existsSync(CHAIN_FILE)) {
    return JSON.parse(readFileSync(CHAIN_FILE, 'utf8'))
  }
  return { genesis: GENESIS, entries: [] }
}

function seqToBytes(seq) {
  const buf = Buffer.alloc(8)
  buf.writeBigUInt64BE(BigInt(seq))
  return buf
}

function computeSourceHash(payload) {
  const canonical = canonicalize(payload) // RFC 8785
  return createHash('sha256')
    .update(DOMAIN_SOURCE + canonical, 'utf8')
    .digest('hex')
}

function computeChainHash(prevHash, sourceHash, seq) {
  return createHash('sha256')
    .update(DOMAIN_CHAIN + prevHash + sourceHash, 'utf8')
    .update(seqToBytes(seq))
    .digest('hex')
}

function signSourceHash(sourceHash) {
  return sign(null, Buffer.from(sourceHash, 'hex'), privateKey).toString('base64')
}

function appendEntry(payload) {
  const chain = loadChain()
  const counter = loadCounter()

  const seq = counter.last_seq + 1

  // Validate: chain's last seq must match counter
  if (chain.entries.length > 0) {
    const lastEntrySeq = chain.entries[chain.entries.length - 1].seq
    if (lastEntrySeq !== counter.last_seq) {
      throw new Error(`COUNTER_MISMATCH: chain=${lastEntrySeq}, counter=${counter.last_seq}`)
    }
  }

  // Compute hashes
  const sourceHash = computeSourceHash(payload)
  const prevHash = chain.entries.length > 0
    ? chain.entries[chain.entries.length - 1].chain_hash
    : GENESIS
  const chainHash = computeChainHash(prevHash, sourceHash, seq)
  const signature = signSourceHash(sourceHash)

  const entry = {
    ...payload,
    seq,
    source_hash: sourceHash,
    chain_hash: chainHash,
    meta: {
      signature,
      device_id: identity.deviceId,
      signed_at: new Date().toISOString()
    }
  }

  chain.entries.push(entry)
  writeFileSync(CHAIN_FILE, JSON.stringify(chain, null, 2))

  // Update counter
  counter.last_seq = seq
  saveCounter(counter)

  return entry
}

// ─── PARSER (Huawei Health CSV) ───
function parseHuaweiCSV(content) {
  const records = parse(content, { columns: true, skip_empty_lines: true, trim: true })
  return records
    .filter(r => r.timestamp || r.time)
    .map(r => {
      const hr = r.heart_rate ? parseInt(r.heart_rate, 10) : null
      const spo2 = r.spo2 ? parseInt(r.spo2, 10) : null

      // No-Primitives: reject 0 as sensor fault
      const validHR = hr !== null && hr > 0 ? hr : null
      const validSpO2 = spo2 !== null && spo2 > 0 ? spo2 : null

      const absent = []
      if (validHR === null) absent.push('heart_rate')
      if (validSpO2 === null) absent.push('spo2')
      absent.push('bp', 'hydration', 'hrv', 'temp', 'ecg')

      return {
        type: validHR === null && validSpO2 === null ? 'SENSOR_ABSENT' : 'VITALS',
        timestamp: r.timestamp
          ? new Date(parseInt(r.timestamp, 10)).toISOString()
          : r.time
            ? new Date(parseInt(r.time, 10)).toISOString()
            : new Date().toISOString(),
        metrics: {
          heart_rate: validHR,
          spo2: validSpO2
        },
        absent,
        source: 'huawei_health_csv',
        confidence: 'medium',
        batch: true
      }
    })
}

// ─── TSA ANCHORING (FreeTSA.org via openssl) ───
async function anchorChain() {
  const chain = loadChain()
  if (chain.entries.length === 0) return

  const head = chain.entries[chain.entries.length - 1].chain_hash
  const counter = loadCounter()

  // Build DER-encoded TimeStampReq using openssl
  const tsqFile = join(__dirname, 'anchor-request.tsq')
  const tsrFile = join(__dirname, 'anchor-response.tsr')

  try {
    // Write the head hash to a temp file for openssl to hash
    const hashFile = join(__dirname, 'anchor-hash.tmp')
    writeFileSync(hashFile, Buffer.from(head, 'hex'))

    // Create the .tsq request
    execSync(
      `openssl ts -query -data ${hashFile} -sha256 -cert -out ${tsqFile}`,
      { timeout: 10000 }
    )

    // POST to FreeTSA
    const tsqContent = readFileSync(tsqFile)
    const response = await fetch('https://freetsa.org/tsa', {
      method: 'POST',
      headers: { 'Content-Type': 'application/timestamp-query' },
      body: tsqContent
    })

    if (!response.ok) {
      console.error(`[TSA] FreeTSA returned ${response.status}`)
      return
    }

    const tsrContent = Buffer.from(await response.arrayBuffer())
    writeFileSync(tsrFile, tsrContent)

    // Append anchor entry
    const anchorPayload = {
      type: 'TSA_ANCHOR',
      timestamp: new Date().toISOString(),
      anchored_chain_hash: head,
      tsa: 'freetsa.org',
      tsa_token: tsrContent.toString('base64')
    }

    const entry = appendEntry(anchorPayload)
    counter.last_anchored_at = new Date().toISOString()
    saveCounter(counter)

    console.log(`[TSA] Anchored head ${head.slice(0, 16)}... at seq ${entry.seq}`)
    broadcast({ type: 'anchor', data: entry })

    // Cleanup
    try {
      const { unlinkSync } = await import('fs')
      unlinkSync(hashFile)
      unlinkSync(tsqFile)
    } catch {}

  } catch (err) {
    console.error(`[TSA] Anchor failed: ${err.message}`)
    // Offline: log the attempt, retry next cycle
  }
}

// ─── WEBSOCKET ───
const wss = new WebSocketServer({ port: PORT, host: '0.0.0.0' })

wss.on('connection', (ws) => {
  console.log('[WS] Client connected')
  ws.send(JSON.stringify({ type: 'identity', deviceId: identity.deviceId, publicKey: identity.publicKey }))

  // Send last 20 entries on connect
  const chain = loadChain()
  ws.send(JSON.stringify({ type: 'chain_history', entries: chain.entries.slice(-20) }))
})

function broadcast(payload) {
  const msg = JSON.stringify(payload)
  wss.clients.forEach(c => { if (c.readyState === 1) c.send(msg) })
}

// ─── FILE WATCHER ───
if (!existsSync(WATCH_DIR)) mkdirSync(WATCH_DIR, { recursive: true })

let lastEmit = Date.now()

const watcher = chokidar.watch(WATCH_DIR, {
  ignoreInitial: true,
  awaitWriteFinish: { stabilityThreshold: 2000 }
})

watcher.on('add', (filePath) => {
  console.log(`[FILE] Detected: ${filePath}`)
  let records = []

  try {
    const content = readFileSync(filePath, 'utf8')
    if (filePath.endsWith('.csv')) {
      records = parseHuaweiCSV(content)
    }

    for (const record of records) {
      const entry = appendEntry(record)
      lastEmit = Date.now() // FIX: reset on every real reading
      broadcast({ type: 'vitals', data: entry })

      console.log(`[WORM] seq=${entry.seq} HR=${record.metrics.heart_rate ?? '—'} ` +
        `SpO2=${record.metrics.spo2 ?? '—'} ` +
        `chain=${entry.chain_hash.slice(0, 12)}...`)
    }
    console.log(`[FILE] Processed ${records.length} records from ${filePath}`)
  } catch (err) {
    console.error(`[ERROR] ${err.message}`)
    broadcast({ type: 'error', message: err.message })
  }
})

// ─── FAIL-CLOSED (properly resets) ───
setInterval(() => {
  if (Date.now() - lastEmit > 15000) {
    const absentPayload = {
      type: 'SENSOR_ABSENT',
      timestamp: new Date().toISOString(),
      metrics: { heart_rate: null, spo2: null },
      absent: ['heart_rate', 'spo2', 'bp', 'hydration', 'hrv', 'temp', 'ecg'],
      source: 'none',
      confidence: 'none',
      status: 'ABSENT'
    }
    try {
      const entry = appendEntry(absentPayload)
      broadcast({ type: 'vitals', data: entry })
      console.log(`[FAIL-CLOSED] seq=${entry.seq} SENSOR_ABSENT`)
    } catch (err) {
      console.error(`[FAIL-CLOSED] Error: ${err.message}`)
    }
    lastEmit = Date.now() // Reset to avoid spamming every 5s
  }
}, 5000)

// ─── HEARTBEAT (every 60s, even without data) ───
setInterval(() => {
  const hbPayload = {
    type: 'HEARTBEAT',
    timestamp: new Date().toISOString(),
    metrics: null,
    device_status: 'ONLINE',
    sensor_status: { cubot: lastEmit < Date.now() - 15000 ? 'DISCONNECTED' : 'CONNECTED' }
  }
  try {
    const entry = appendEntry(hbPayload)
    broadcast({ type: 'heartbeat', data: entry })
  } catch (err) {
    console.error(`[HEARTBEAT] Error: ${err.message}`)
  }
}, 60000)

// ─── TSA ANCHOR (every 24h) ───
setInterval(anchorChain, 24 * 60 * 60 * 1000)
// Also anchor on startup if last anchor > 24h old
const counter = loadCounter()
if (!counter.last_anchored_at || Date.now() - new Date(counter.last_anchored_at) > 24 * 3600 * 1000) {
  setTimeout(anchorChain, 5000) // 5s after startup
}

// ─── START ───
console.log(`\n[VVU BRIDGE] v2.0`)
console.log(`[VVU BRIDGE] Port: ${PORT}`)
console.log(`[VVU BRIDGE] Watching: ${WATCH_DIR}`)
console.log(`[VVU BRIDGE] Chain: ${CHAIN_FILE}`)
console.log(`[VVU BRIDGE] Device: ${identity.deviceId}`)
console.log(`[VVU BRIDGE] Genesis: ${GENESIS.slice(0, 16)}...`)
console.log(`[VVU BRIDGE] Mode: OFFLINE (TSA anchor when online)\n`)
