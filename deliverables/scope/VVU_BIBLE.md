# VVU BIBLE (compressed) · v0.1

Status: working canon. Every factual claim here is either a design rule (true by construction) or marked [VERIFY]. Do not state [VERIFY] items externally.

## 1. The one idea
- The **estate** is the physical thing. It does not change: a pipe is a pipe, a pump is a pump, a transaction is a transaction.
- The **narrative** is what we render on top: twin, game, dashboard, statement.
- Rule: never change the estate to fit the narrative. Simulate, learn patterns, prove with physics, render.
- We hand over the receipt and the verifier. We do not ask to be trusted.

## 2. Non-negotiables (the No-Primitives Law)
1. No guessing, interpolating, or fallback geometry presented as sensor data.
2. Sensor loss → **fail closed**. `SENSOR_ABSENT` is a receipt, not an error.
3. Every state change that matters is written to an append-only chain (WORM).
4. Simulated data is labelled `SIM` in the data, the UI, and the ledger. Never shown as LIVE.
5. Anything not yet verified is labelled `[VERIFY]` or `DEMO`, in code and in pitch material.
6. Fail-closed timeout: 15 s without telemetry (matches the workspace `chain.ts`).

## 3. Receipt chain: canonical spec (decision needed, see §8)
Four specs currently exist in the materials. Pick one. Proposed canonical = the manifesto spec:
- Canonicalisation: RFC 8785 JCS.
- `source_hash = SHA256(DOMAIN_SOURCE || JCS(payload))`
- `chain_hash = SHA256(DOMAIN_CHAIN || prev || source_hash || seq as uint64 BE)`
- `genesis = SHA256(DOMAIN_CHAIN || "GENESIS")`
- Signature: Ed25519 over `source_hash`.
- Anchoring: RFC 3161 timestamp, [VERIFY] the TSA choice and cadence before relying on it.
- Verifier must need no phone-home and no API key. Output: `CHAIN INTACT: n entries verified`.
- Required failure modes with test vectors: tamper → `SOURCE_HASH_MISMATCH`; deleted row → `SEQ_GAP`; silence >15 s → `SENSOR_ABSENT`; silence >60 s → `HEARTBEAT`.

## 4. Vocabulary (use exact strings)
- Zones/assets: name them by function (ENGINE, DRIVETRAIN, BRAKE_FL…). Never invent component IDs for a model that doesn't have them.
- States: `LIVE`, `SIM`, `SENSOR_ABSENT`, `FAIL_CLOSED`, `LEAK_ACTIVE`, `BREAKER_TRIPPED`, `NODE_UNREACHABLE`, `WATER_LOSS_RECEIPT`, `FRAUD_PATTERN_DETECTED`.
- Trust layer: "Trust OS". Core engine stages: DECODE · VERIFY · CONSENT · SEQUENCE · MERGE · DECIDE · EMIT.
- Skins: one engine, many verticals (health, finance, industrial, infrastructure, community, games). Same engine, different narrative.

## 5. Agent memory (how we run our own agents)
Adopted from the AI DevCon talk on agent memory. The principles are the design, not the slides:
- Files, not a database. Markdown with frontmatter, loaded progressively: frontmatter and search pull in what's relevant, never the whole store.
- Two scopes: **read-only org conventions** (this file, style guide, security, oncall) and **read-write team/agent memory** (deploy notes, known flaky tests, repo layout).
- Every write carries a precondition: a content hash of the version it replaces. Conflicts fail, they don't overwrite.
- Every write is attributed (author/session/time) and reversible (version history).
- Portability: memory is files plus a standalone API. Memory goes where the agent goes.

## 6. Pitch discipline
- Lead with the proof, not the vision: a live twin catching a real discrepancy, with its receipt.
- Every number on a slide carries a source tag: `[MEASURED]`, `[PUBLIC: source]`, `[DEMO]`, or `[VERIFY]`. No untagged numbers.
- No named customers or partners as "deployed" unless signed. Use "pilot in discussion" otherwise.
- Demo values (HR 72 BPM, Vehicle Integrity 87%, score 1240) must be tagged `[DEMO]` on the slide.

## 7. Estate / narrative drift check
Ask every new artifact: does it change what is physically true, or only how it is shown? If it changes the physical claim, it fails review.

## 8. Open decisions (blocking)
1. Canonical chain spec (§3). Current code disagrees: the workspace `chain.ts` format, a `bench-chain-v1` format, and a `sha256(prev + block)` format in the public pools page.
2. Public vs private: `robots.txt` currently allows all crawlers on `public/`. Confirm nothing marked "partners only" is in that folder.
3. Deployment claims: the manifesto says "deployed for" three named companies while the offer is a 30-day pilot. Clear or remove.
4. Synthetic demo numbers in the manifesto conflict with the No-Primitives Law. Tag them or cut them.
5. Source-of-truth ownership for each claim, and who signs off before external use.

## 9. Do-not list
- No fabricated readings, fallback values, or "nominal" placeholders.
- No attribution of quotes to real people unless verified.
- No licence-breaking asset use. Current known: the D-Max GLB is CC-BY-4.0 and needs attribution (Şevki ÜNAL).
- No secrets, keys, or customer identifiers in the repo.
