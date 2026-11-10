# VVU Trust OS: Independent Cryptographic Verification

> **"Assertion ≠ Evidence. We don't ask you to trust our dashboard. We hand you the receipt and the script to verify it yourself."**

## 1. The Core Problem

In critical infrastructure — whether it is a hospital monitoring a patient's heart rate, a municipality tracking water loss, or a bank processing a high-value transfer — systems currently ask you to *trust* their dashboards. If a sensor drops, they interpolate. If a user games a wellness app, they accept the fake data. If a transaction is fraudulent, they rely on internal, editable logs.

**VVU Trust OS is the trust layer for physical reality.** We operate on a strict **No-Primitives Law**. We do not guess, interpolate, or render fake data. If a sensor fails, we fail closed and generate a cryptographically signed **WORM (Write Once, Read Many)** receipt proving the absence of data.

This repository contains the **Auditor**. It is a zero-dependency verification script that allows any third party (an auditor, a regulator, a financial institution, or a court) to independently verify the integrity of a VVU WORM chain offline.

## 2. The Entire Operational Scope: One Engine, Different Skins

The exact same cryptographic substrate (`Claim → Proof Obligation → Evidence → Verification → Decision → Receipt`) secures completely different verticals.

| Industry / Vertical | The Skin (UI / Data Source) | The Estate (What is actually being proven) | The Fail-Closed Trigger |
| :--- | :--- | :--- | :--- |
| **Health / Wearables** | Universal Avatar (Biometrics + Health Apps) | Human Vitals (HR, SpO2, HRV) | Sensor removed → `SENSOR_ABSENT` (0 BPM rejected) |
| **Finance / Fraud** | Payment Gateways & Core Banking | Transaction Sequences (Beneficiary creation, balance checks) | Unusual sequence anomaly → `FRAUD_PATTERN_DETECTED` |
| **Industrial / IoT** | Digital Twins (Heavy Machinery, Factories) | Plant telemetry (Water flow, breaker state, temperature) | Pipe leak or overcurrent → `LEAK_ACTIVE` / `BREAKER_TRIPPED` |
| **Infrastructure** | Uptime Dashboards (Hosting, DNS, Edge Nodes) | Server health, routing stability, network uptime | Node offline / DDoS → `NODE_UNREACHABLE` |
| **Community / Gov** | Smart City Dashboards (Water, Power, Roads) | Bulk utilities in vs. billed out, physical asset state | 8.0 L/s missing → `WATER_LOSS_RECEIPT` |

## 3. How the Math Works (The WORM Chain)

Every event in the VVU engine is signed and appended to a hash chain. The chain is stored as a simple JSON file (`chain.json`).

### Spec

- **Canonicalization:** RFC 8785 JCS via `canonicalize` package. Reference implementation listed in RFC 8785 Appendix G. Zero dependencies. `import canonicalize from 'canonicalize'`
- **Signature:** Ed25519 over `source_hash`
- **Anchoring:** RFC 3161 via FreeTSA.org. `POST https://freetsa.org/tsa` with `Content-Type: application/timestamp-query`, body = DER-encoded TimeStampReq built with `openssl ts -query`. No Node library needed.

### The Hash Formula

```text
source_hash(n) = SHA256( DOMAIN_SOURCE + canonicalize(payload_n) )
chain_hash(n)  = SHA256( DOMAIN_CHAIN + chain_hash(n-1) + source_hash(n) + seq(n) as uint64 BE )

Where:
  DOMAIN_SOURCE = 'VVU-SOURCE-v1'
  DOMAIN_CHAIN  = 'VVU-CHAIN-v1'
  GENESIS = SHA256( DOMAIN_CHAIN + 'GENESIS' )
```

### The Chain Structure

```json
{
  "genesis": "GENESIS_HASH",
  "entries": [
    {
      "seq": 0,
      "type": "VITALS",
      "timestamp": "2026-11-05T14:32:03.127Z",
      "metrics": { "heart_rate": 72, "spo2": 98 },
      "absent": ["bp", "hydration", "hrv", "temp", "ecg"],
      "source": "wearable_device",
      "confidence": "medium",
      "batch": true,
      "source_hash": "f4a2b8c1...",
      "chain_hash": "9e3d1a7f...",
      "meta": {
        "signature": "base64_ed25519_sig",
        "device_id": "a3f8c21e9b7d4e6f",
        "signed_at": "2026-11-05T14:32:03.130Z"
      }
    }
  ]
}
```

## 4. The Verification Script (`verify-chain.js`)

```js
// verify-chain.js — RFC 8785 JCS compliant chain verifier
// Usage: node verify-chain.js [path-to-chain.json] [path-to-identity.json]

import { createHash, createPublicKey, verify as edVerify } from 'crypto'
import { readFileSync } from 'fs'
import canonicalize from 'canonicalize'

const DOMAIN_SOURCE = 'VVU-SOURCE-v1'
const DOMAIN_CHAIN  = 'VVU-CHAIN-v1'
const GENESIS = createHash('sha256').update(DOMAIN_CHAIN + 'GENESIS').digest('hex')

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

  if (genesis !== GENESIS) return fail(0, 'GENESIS_MISMATCH', `Expected ${GENESIS.slice(0,16)}...`)

  let expectedPrev = GENESIS
  let expectedSeq = 0
  let lastAnchor = null
  const warnings = []

  for (const entry of entries) {
    if (entry.seq !== expectedSeq)
      return fail(entry.seq, 'SEQ_GAP', `Expected seq ${expectedSeq}, got ${entry.seq}`)

    const payload = { ...entry }
    delete payload.source_hash
    delete payload.chain_hash
    delete payload.seq
    delete payload.meta

    const recomputedSource = sha256(DOMAIN_SOURCE + canonicalize(payload))
    if (recomputedSource !== entry.source_hash)
      return fail(entry.seq, 'SOURCE_HASH_MISMATCH', 'Payload was altered after signing')

    const recomputedChain = sha256(
      DOMAIN_CHAIN + expectedPrev + entry.source_hash,
      seqToBytes(entry.seq)
    )
    if (recomputedChain !== entry.chain_hash)
      return fail(entry.seq, 'CHAIN_LINK_BROKEN', 'Link does not match predecessor')

    if (entry.meta?.signature) {
      const sigValid = edVerify(
        null,
        Buffer.from(entry.source_hash, 'hex'),
        publicKey,
        Buffer.from(entry.meta.signature, 'base64')
      )
      if (!sigValid)
        return fail(entry.seq, 'SIG_INVALID', 'Signature does not verify against device key')
    }

    if (entry.type === 'TSA_ANCHOR') {
      lastAnchor = entry
      if (entry.anchored_chain_hash !== expectedPrev)
        return fail(entry.seq, 'ANCHOR_HASH_MISMATCH', 'Anchored hash does not match chain head')
    }

    if (expectedSeq > 0) {
      const prev = entries[expectedSeq - 1]
      const gap = new Date(entry.timestamp) - new Date(prev.timestamp)
      if (gap > 5 * 60 * 1000)
        warnings.push(`⚠ GAP: ${Math.round(gap / 60000)} min between seq ${prev.seq} and ${entry.seq}`)
    }

    expectedPrev = entry.chain_hash
    expectedSeq++
  }

  if (lastAnchor) {
    const age = Date.now() - new Date(lastAnchor.timestamp).getTime()
    if (age > 48 * 3600 * 1000)
      warnings.push(`⚠ STALE ANCHOR: last TSA anchor is ${Math.round(age / 3600000)}h old`)
  } else {
    warnings.push('⚠ NO TSA ANCHOR: chain is not externally anchored')
  }

  for (const w of warnings) console.log(w)
  console.log(`\n✅ CHAIN INTACT: ${expectedSeq} entries verified`)
  console.log(`   Head: ${expectedPrev}`)
  console.log(`   Last anchor: ${lastAnchor ? `seq ${lastAnchor.seq} @ ${lastAnchor.timestamp}` : 'NONE'}`)

  return { valid: true, count: expectedSeq, head: expectedPrev }
}

function fail(seq, reason, detail) {
  console.error(`\n❌ ${reason} at seq ${seq}: ${detail}`)
  return { valid: false, at: seq, reason, detail }
}

const chainPath = process.argv[2] || './chain.json'
const identityPath = process.argv[3] || './identity.json'

try {
  verifyChain(chainPath, identityPath)
} catch (err) {
  console.error(`❌ FATAL: ${err.message}`)
  process.exit(1)
}
```

## 5. The Failure Modes

| Error | What it means | Example | Action |
| :--- | :--- | :--- | :--- |
| `OUT_OF_ORDER_SEQ` / `SEQ_GAP` | Entries reordered or deleted | Fraudster deletes log showing beneficiary added before transfer | Treat all after break as untrusted |
| `SOURCE_HASH_MISMATCH` | Payload edited after signing | Factory edits temperature log to hide overheat | That entry is tampered. Flag it. |
| `CHAIN_LINK_BROKEN` | Foreign entry spliced in | Bad actor injects fake clean water reading | All after break untrusted |
| `SIG_INVALID` | Ed25519 does not verify | Spoofed heart rate from non-user device | Reject entry |
| `GENESIS_MISMATCH` | Wrong chain / wrong domain | Verifying wrong network chain | Reject chain |

### The "Offline Gap" (Proof of Life)

If a device is offline 08:00 to 14:00, chain shows time gap between `seq=42` and `seq=43`. Chain still verifies. Gap itself is a receipt: _"No data was produced because device was offline."_ Liveness warning, not tampering.

## 6. The One-Liner

> _"An auditor takes the `chain.json` file, runs `node verify-chain.js`, and gets `✅ CHAIN INTACT: 4,217 entries verified`. No phone call to the vendor. No API key. No trust. Just math."_

*Designed as an open standard for independent verification across critical infrastructure, healthcare, finance, and industrial telemetry.*

---

### Bridge `package.json` for Public Repo

```json
{
  "name": "vvu-bridge",
  "version": "2.0.0",
  "type": "module",
  "dependencies": {
    "ws": "^8.17.0",
    "chokidar": "^3.6.0",
    "csv-parse": "^5.5.6",
    "canonicalize": "^1.0.1"
  }
}
```
