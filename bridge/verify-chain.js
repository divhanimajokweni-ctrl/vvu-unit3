// verify-chain.js — RFC 8785 JCS compliant chain verifier
// Usage: node verify-chain.js [path-to-chain.json] [path-to-identity.json]
// Run:   node verify-chain.js ./chain.json ./identity.json

import { createHash, createPublicKey, verify as edVerify } from 'crypto'
import { readFileSync } from 'fs'
import canonicalize from 'canonicalize'

const DOMAIN_SOURCE = 'VVU-SOURCE-v1'
const DOMAIN_CHAIN  = 'VVU-CHAIN-v1'
const GENESIS = createHash('sha256')
  .update(DOMAIN_CHAIN + 'GENESIS')
  .digest('hex')

function seqToBytes(seq) {
  const buf = Buffer.alloc(8)
  buf.writeBigUInt64BE(BigInt(seq))
  return buf
}

function sha256(...parts) {
  const h = createHash('sha256')
  for (const p of parts) h.update(p)
  return h.digest('hex')
}

function verifyChain(chainPath, identityPath) {
  const chain = JSON.parse(readFileSync(chainPath, 'utf8'))
  const identity = JSON.parse(readFileSync(identityPath, 'utf8'))

  const publicKey = createPublicKey({
    key: Buffer.from(identity.publicKey, 'base64'),
    format: 'der',
    type: 'spki'
  })

  const { genesis, entries } = chain

  // Verify genesis matches spec
  if (genesis !== GENESIS) {
    return fail(0, 'GENESIS_MISMATCH', `Expected ${GENESIS.slice(0,16)}..., got ${genesis.slice(0,16)}...`)
  }

  let expectedPrev = GENESIS
  let expectedSeq = 0
  let lastAnchor = null
  const warnings = []

  for (const entry of entries) {
    // 1. SEQ (monotonic, no gaps)
    if (entry.seq !== expectedSeq) {
      return fail(entry.seq, 'SEQ_GAP', `Expected seq ${expectedSeq}, got ${entry.seq}`)
    }

    // 2. SOURCE HASH (JCS + domain tag)
    const payload = { ...entry }
    delete payload.source_hash
    delete payload.chain_hash
    delete payload.seq // seq is added by the chain, not part of the signed payload
    delete payload.meta // meta is added after signing

    const canonical = canonicalize(payload)
    const recomputedSource = sha256(DOMAIN_SOURCE + canonical)

    if (recomputedSource !== entry.source_hash) {
      return fail(entry.seq, 'SOURCE_HASH_MISMATCH', 'Payload was altered after signing')
    }

    // 3. CHAIN HASH (domain + prev + source + seq as uint64 BE)
    const recomputedChain = sha256(
      DOMAIN_CHAIN + expectedPrev + entry.source_hash,
      seqToBytes(entry.seq)
    )

    if (recomputedChain !== entry.chain_hash) {
      return fail(entry.seq, 'CHAIN_LINK_BROKEN', 'Link does not match predecessor')
    }

    // 4. SIGNATURE (Ed25519 over source_hash)
    if (entry.meta?.signature) {
      const sigValid = edVerify(
        null,
        Buffer.from(entry.source_hash, 'hex'),
        publicKey,
        Buffer.from(entry.meta.signature, 'base64')
      )
      if (!sigValid) {
        return fail(entry.seq, 'SIG_INVALID', 'Signature does not verify against device key')
      }
    }

    // 5. TSA ANCHOR
    if (entry.type === 'TSA_ANCHOR') {
      lastAnchor = entry
      if (entry.anchored_chain_hash !== expectedPrev) {
        return fail(entry.seq, 'ANCHOR_HASH_MISMATCH', 'Anchored hash does not match chain head at that point')
      }
    }

    // 6. GAP DETECTION
    if (expectedSeq > 0) {
      const prev = entries[expectedSeq - 1]
      const gap = new Date(entry.timestamp) - new Date(prev.timestamp)
      if (gap > 5 * 60 * 1000) {
        warnings.push(` GAP: ${Math.round(gap / 60000)} min between seq ${prev.seq} and ${entry.seq}`)
      }
    }

    expectedPrev = entry.chain_hash
    expectedSeq++
  }

  // 7. STALE ANCHOR CHECK
  if (lastAnchor) {
    const age = Date.now() - new Date(lastAnchor.timestamp).getTime()
    if (age > 48 * 3600 * 1000) {
      warnings.push(` STALE ANCHOR: last TSA anchor is ${Math.round(age / 3600000)}h old`)
    }
  } else {
    warnings.push(' NO TSA ANCHOR: chain is not externally anchored')
  }

  // 8. COUNTER CHECK (if counter.json provided)
  // (skipped here; verify separately if needed)

  for (const w of warnings) console.log(w)
  console.log(`\n CHAIN INTACT: ${expectedSeq} entries verified`)
  console.log(`   Head: ${expectedPrev}`)
  console.log(`   Last anchor: ${lastAnchor ? `seq ${lastAnchor.seq} @ ${lastAnchor.timestamp}` : 'NONE'}`)
  console.log(`   Warnings: ${warnings.length}`)
  return { valid: true, count: expectedSeq, head: expectedPrev }
}

function fail(seq, reason, detail) {
  console.error(`\n❌ ${reason} at seq ${seq}: ${detail}`)
  return { valid: false, at: seq, reason, detail }
}

// ─── MAIN ───
const chainPath = process.argv[2] || './chain.json'
const identityPath = process.argv[3] || './identity.json'

try {
  verifyChain(chainPath, identityPath)
} catch (err) {
  console.error(`❌ FATAL: ${err.message}`)
  process.exit(1)
}
