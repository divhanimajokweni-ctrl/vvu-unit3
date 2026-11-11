// VVU chain verifier. Run: node verify-chain.js [chain.json] [identity.json]
import { createHash, verify, createPublicKey } from 'crypto'
import { readFileSync, existsSync } from 'fs'
import canonicalize from 'canonicalize'

const chainFile = process.argv[2] ?? './chain.json'
const idFile = process.argv[3] ?? './identity.json'

const DOMAIN_SOURCE = 'VVU-SOURCE-v1'
const DOMAIN_CHAIN = 'VVU-CHAIN-v1'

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

const chain = JSON.parse(readFileSync(chainFile, 'utf8'))
const ident = JSON.parse(readFileSync(idFile, 'utf8'))
const pub = createPublicKey({
  key: Buffer.from(ident.publicKey, 'base64'),
  format: 'der',
  type: 'spki',
})

const GENESIS = sha256hex(DOMAIN_CHAIN + 'GENESIS')
if (chain.genesis !== GENESIS) {
  console.log(`❌ GENESIS_MISMATCH: expected ${GENESIS}`)
  process.exit(1)
}

let prev = GENESIS
let lastTs = null
let lastAnchorSeq = null
let lastAnchorHead = null

for (let i = 0; i < chain.entries.length; i++) {
  const e = chain.entries[i]

  if (e.seq !== i) {
    console.log(`❌ SEQ_GAP at index ${i}: expected seq ${i}, got ${e.seq}`)
    process.exit(1)
  }

  // Rebuild the sealed body exactly as server.js did.
  const { source_hash, chain_hash, meta, ...body } = e
  const recomputedSource = sha256hex(DOMAIN_SOURCE + canonicalize(body))
  if (recomputedSource !== source_hash) {
    console.log(`❌ SOURCE_HASH_MISMATCH at seq ${e.seq}: payload altered after sealing`)
    process.exit(1)
  }

  const recomputedChain = chainHash(prev, source_hash, e.seq)
  if (recomputedChain !== chain_hash) {
    console.log(`❌ CHAIN_LINK_BROKEN at seq ${e.seq}: link does not match predecessor`)
    process.exit(1)
  }

  const sig = Buffer.from(meta.signature, 'base64')
  if (!verify(null, Buffer.from(source_hash, 'hex'), pub, sig)) {
    console.log(`❌ SIG_INVALID at seq ${e.seq}: not signed by this device`)
    process.exit(1)
  }

  if (e.type === 'TSA_ANCHOR') {
    lastAnchorSeq = e.seq
    lastAnchorHead = e.anchored_chain_hash
    if (e.anchored_chain_hash !== prev) {
      console.log(`❌ ANCHOR_HASH_MISMATCH at seq ${e.seq}: anchor does not point at prior head`)
      process.exit(1)
    }
    // Token signature is NOT checked here. Verify it with `openssl ts -verify`.
  }

  if (lastTs && e.timestamp) {
    const gap = new Date(e.timestamp) - new Date(lastTs)
    if (gap > 5 * 60 * 1000) console.warn(`⚠ GAP ${Math.round(gap / 60000)} min before seq ${e.seq}`)
  }
  lastTs = e.timestamp
  prev = chain_hash
}

if (lastAnchorSeq === null) console.warn('⚠ NO TSA ANCHOR: chain is not externally anchored')

console.log(`✅ CHAIN INTACT: ${chain.entries.length} entries verified, head ${prev.slice(0, 16)}...`)
