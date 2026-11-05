// VVU Bridge — offline-capable capture, sign, chain, broadcast.
// Unverified: Huawei CSV column names, TSA request/response handling.
import { WebSocketServer } from 'ws'
import chokidar from 'chokidar'
import { readFileSync, writeFileSync, existsSync, mkdirSync, unlinkSync, renameSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import { generateKeyPairSync, createPrivateKey, createPublicKey, createHash, sign } from 'crypto'
import { execFileSync } from 'child_process'
import { parse } from 'csv-parse/sync'
import canonicalize from 'canonicalize'

const HERE = dirname(fileURLToPath(import.meta.url))
const PORT = 8765
const WATCH_DIR = join(HERE, 'incoming')
const CHAIN_FILE = join(HERE, 'chain.json')
const IDENTITY_FILE = join(HERE, 'identity.json')

const DOMAIN_SOURCE = 'VVU-SOURCE-v1'
const DOMAIN_CHAIN = 'VVU-CHAIN-v1'
const GENESIS = sha256hex(DOMAIN_CHAIN + 'GENESIS')

const FAIL_CLOSED_MS = 15_000
const HEARTBEAT_MS = 60_000
const TSA_ANCHOR_MS = 24 * 60 * 60 * 1000
const TSA_URL = 'https://freetsa.org/tsa'
const VITALS = ['heart_rate', 'spo2']

// ─── helpers ───────────────────────────────────────────────
function sha256hex(s) {
  return createHash('sha256').update(s, 'utf8').digest('hex')
}

function seqBytes(seq) {
  const b = Buffer.alloc(8)
  b.writeBigUInt64BE(BigInt(seq))
  return b
}

function chainHash(prev, sourceHash, seq) {
  return createHash('sha256')
    .update(DOMAIN_CHAIN, 'utf8')
    .update(prev, 'utf8')
    .update(sourceHash, 'utf8')
    .update(seqBytes(seq))
    .digest('hex')
}

// ─── identity (generated once; key file must be chmod 600) ─
let identity
if (existsSync(IDENTITY_FILE)) {
  identity = JSON.parse(readFileSync(IDENTITY_FILE, 'utf8'))
} else {
  const { publicKey, privateKey } = generateKeyPairSync('ed25519')
  identity = {
    deviceId: createHash('sha256')
      .update(publicKey.export({ type: 'spki', format: 'der' }))
      .digest('hex')
      .slice(0, 16),
    publicKey: publicKey.export({ type: 'spki', format: 'der' }).toString('base64'),
    privateKey: privateKey.export({ type: 'pkcs8', format: 'der' }).toString('base64'),
  }
  writeFileSync(IDENTITY_FILE, JSON.stringify(identity, null, 2), { mode: 0o600 })
  console.log(`[IDENTITY] generated device_id=${identity.deviceId}`)
}
const signingKey = createPrivateKey({
  key: Buffer.from(identity.privateKey, 'base64'),
  format: 'der',
  type: 'pkcs8',
})

// ─── chain storage ─────────────────────────────────────────
function loadChain() {
  if (existsSync(CHAIN_FILE)) return JSON.parse(readFileSync(CHAIN_FILE, 'utf8'))
  return { genesis: GENESIS, entries: [] }
}

function nextSeqAndPrev(chain) {
  const n = chain.entries.length
  const prev = n === 0 ? chain.genesis : chain.entries[n - 1].chain_hash
  return { seq: n, prev }
}

// Build a sealed entry. payload contains only domain fields.
function sealEntry(chain, payload) {
  const { seq, prev } = nextSeqAndPrev(chain)
  const body = { seq, ...payload }
  const sourceHash = sha256hex(DOMAIN_SOURCE + canonicalize(body))
  const signature = sign(null, Buffer.from(sourceHash, 'hex'), signingKey).toString('base64')
  const entry = {
    ...body,
    source_hash: sourceHash,
    chain_hash: chainHash(prev, sourceHash, seq),
    meta: {
      signature,
      device_id: identity.deviceId,
      signed_at: new Date().toISOString(),
    },
  }
  return entry
}

// Append atomically: write temp then rename.
function commit(entry) {
  const chain = loadChain()
  chain.entries.push(entry)
  const tmp = CHAIN_FILE + '.tmp'
  writeFileSync(tmp, JSON.stringify(chain, null, 2))
  renameSync(tmp, CHAIN_FILE)
  return entry
}

// ─── parsing (Huawei CSV — column names UNVERIFIED) ─────────
function parseHealthCsv(content) {
  const rows = parse(content, { columns: true, skip_empty_lines: true, trim: true })
  const out = []
  for (const r of rows) {
    const ts = r.timestamp ? Number(r.timestamp) : NaN
    if (!Number.isFinite(ts)) continue
    const hrRaw = r.heart_rate ?? ''
    const spo2Raw = r.spo2 ?? ''
    let hr = hrRaw === '' ? null : Number(hrRaw)
    let spo2 = spo2Raw === '' ? null : Number(spo2Raw)
    // 0 is a sensor fault, not a measurement.
    if (hr !== null && (!Number.isFinite(hr) || hr <= 0)) hr = null
    if (spo2 !== null && (!Number.isFinite(spo2) || spo2 <= 0)) spo2 = null
    const absent = VITALS.filter((k) => (k === 'heart_rate' ? hr : spo2) === null)
    out.push({
      type: 'VITALS',
      timestamp: new Date(ts).toISOString(),
      metrics: { heart_rate: hr, spo2 },
      absent,
      source: 'huawei_health_csv',
      confidence: 'medium',
      batch: true,
    })
  }
  return out
}

// ─── WebSocket ─────────────────────────────────────────────
const wss = new WebSocketServer({ port: PORT, host: '0.0.0.0' })

function broadcast(msg) {
  const s = JSON.stringify(msg)
  for (const c of wss.clients) if (c.readyState === 1) c.send(s)
}

wss.on('connection', (ws) => {
  ws.send(JSON.stringify({ type: 'identity', deviceId: identity.deviceId, publicKey: identity.publicKey }))
  ws.send(JSON.stringify({ type: 'chain_history', entries: loadChain().entries.slice(-10) }))
})

// ─── liveness: fail-closed + heartbeat ─────────────────────
let lastRealReading = 0 // epoch ms; updated ONLY by real data

function emit(payload) {
  const chain = loadChain()
  const entry = commit(sealEntry(chain, payload))
  broadcast({ type: 'entry', data: entry })
  return entry
}

setInterval(() => {
  if (lastRealReading === 0 || Date.now() - lastRealReading > FAIL_CLOSED_MS) {
    const e = emit({
      type: 'SENSOR_ABSENT',
      timestamp: new Date().toISOString(),
      metrics: { heart_rate: null, spo2: null },
      absent: [...VITALS],
      source: 'none',
      confidence: 'none',
    })
    console.log(`[FAIL-CLOSED] seq=${e.seq} SENSOR_ABSENT`)
  }
}, 5_000)

setInterval(() => {
  const e = emit({
    type: 'HEARTBEAT',
    timestamp: new Date().toISOString(),
    metrics: null,
    device_status: 'ONLINE',
  })
  console.log(`[HEARTBEAT] seq=${e.seq}`)
}, HEARTBEAT_MS)

// ─── file ingestion ────────────────────────────────────────
if (!existsSync(WATCH_DIR)) mkdirSync(WATCH_DIR, { recursive: true })

chokidar
  .watch(WATCH_DIR, { ignoreInitial: true, awaitWriteFinish: { stabilityThreshold: 2000 } })
  .on('add', (file) => {
    if (!file.endsWith('.csv')) return
    try {
      const records = parseHealthCsv(readFileSync(file, 'utf8'))
      for (const rec of records) {
        const e = emit(rec)
        if (rec.metrics.heart_rate !== null) lastRealReading = Date.now()
        console.log(`[VITALS] seq=${e.seq} HR=${rec.metrics.heart_rate ?? '—'} SpO2=${rec.metrics.spo2 ?? '—'}`)
      }
      console.log(`[FILE] ${file}: ${records.length} records`)
    } catch (err) {
      console.error(`[ERROR] ${file}: ${err.message}`)
    }
  })

// ─── TSA anchor (RFC 3161, FreeTSA) ────────────────────────
// Builds the request with openssl, POSTs it, stores the reply as a TSA_ANCHOR entry.
// If the TSA is unreachable, logs and continues. Chain integrity is unaffected.
async function anchorChain() {
  const chain = loadChain()
  if (chain.entries.length === 0) return
  const head = chain.entries[chain.entries.length - 1].chain_hash
  const tmpQ = join(HERE, '.anchor.tsq')
  const tmpR = join(HERE, '.anchor.tsr')
  try {
    execFileSync('openssl', ['ts', '-query', '-digest', head, '-sha256', '-cert', '-out', tmpQ])
    const res = await fetch(TSA_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/timestamp-query' },
      body: readFileSync(tmpQ),
    })
    if (!res.ok) throw new Error(`TSA HTTP ${res.status}`)
    writeFileSync(tmpR, Buffer.from(await res.arrayBuffer()))
    const token = readFileSync(tmpR).toString('base64')
    const e = emit({
      type: 'TSA_ANCHOR',
      timestamp: new Date().toISOString(),
      anchored_chain_hash: head,
      tsa_response_b64: token,
      tsa_url: TSA_URL,
    })
    console.log(`[ANCHOR] seq=${e.seq} anchored head=${head.slice(0, 16)}...`)
  } catch (err) {
    console.error(`[ANCHOR-FAILED] ${err.message}. Chain not anchored; retry next cycle.`)
  } finally {
    for (const f of [tmpQ, tmpR]) if (existsSync(f)) unlinkSync(f)
  }
}
setInterval(anchorChain, TSA_ANCHOR_MS)

console.log(`[VVU BRIDGE] ws://0.0.0.0:${PORT}  watching ${WATCH_DIR}  chain ${CHAIN_FILE}`)
console.log(`[VVU BRIDGE] device_id=${identity.deviceId}`)
