---
scope: org
kind: memory-index
title: SEARM Estate Memory — Index
created_at: 2026-11-06T20:16:00Z
updated_at: 2026-11-06T23:50:00Z
content_hash: sha256:index-rebuilt-after-cell07-audit
previous_hash: sha256:index-after-task1-task2-completion
attributed_to: agent:zai-code
precondition: sha256:index-rebuilt-after-cell07-audit
reversible: true
---

# SEARM Estate Memory — Index

> *Memory is files. Files are diffable, portable, attributable, reversible.
> The agent loads what it needs, when it needs it — never the whole store.*
> **No-Primitives Law (Skill 1): the agent never fabricates. If a release claims
> to fix drift but the shipped code does not match, the agent records the gap.**

## Estate Map (17 files + 2 scripts · ~84 KB · unified constitution added 2026-11-07T21:40Z)

> **⚡ READ FIRST: `org/UNIFIED_CORE_PUNCHLINE_CONSTITUTION.md`** — the one
> document that unifies all three repos (Doctrine / Surface / Discipline) into a
> single narrative. Every agent working anywhere in VVU ingests this first.
> **Preservation Law: do not decide what to kill or merge — preserve and unify.**

| scope | kind | title | path | version | content_hash |
|---|---|---|---|---|---|
| org | **operating-rules** | **VVU Control Agent Operating Rules — `1*0=1` (READ FIRST)** | `org/VVU_CONTROL_OPERATING_RULES.md` | v1.0.0 | `rules-2026-11-08` |
| org | **unified-constitution** | **VVU Unified Core Punchline Constitution (READ FIRST)** | `org/UNIFIED_CORE_PUNCHLINE_CONSTITUTION.md` | v1.0.0 | `unified-2026-11-07` |
| org | index | SEARM — README | `README.md` | — | `499c4e87…` |
| org | agent-protocol | Agent Execution Protocol (12 Skills + OOD) | `org/agents.md` | v1.7.0 | `6fae3a16…` |
| org | licensing | Asset Licensing & Compliance | `org/licenses.md` | v1.2.0 | `e031e1e9…` |
| org | ai-safety | AI Safety Lifecycle (ISO/PAS 8800) | `org/ai_safety_lifecycle.md` | v1.0.0 | `f7c51e13…` |
| team | architecture | Unified Command Center Architecture | `team/dashboard.md` | — | `481fdd1d…` |
| team | crypto-proofs | WORM Ledger & Cryptographic Proofs | `team/crypto_ledger.md` | — | `c3b84f78…` |
| team | secrets-scaffold | Digital Twin Key Vault Management | `team/api_keys.md` | — | `37a73528…` |
| team | hardware | SEARM Edge Node Hardware Blueprint | `team/edge_node_hardware.md` | — | `cb4ac473…` |
| team | physical-rig | HBK Mk-II Hydro-Bayesian Kernel Architecture | `team/hbk_mk2_doctrine.md` | — | `fb308437…` |
| team | platforms | Digital Twin Rendering Platforms & Engine | `team/digital_twin_platforms.md` | — | `a9d36cda…` |
| team | frontend | Forensic Frontend — Decoupled Spatial Overlay | `team/forensic_frontend.md` | — | `b7983b5b…` |
| team | asset-pipeline | Estate Asset Pipeline — kitbash_stripper + E2E | `team/estate_pipeline.md` | — | `8e6d53f9…` |
| team | edge-runtime | ROCm VRAM & Termux/tmux Setup — Script Contract | `team/rocm_vram_and_termux.md` | — | `c1dde4b0…` |
| team | state-machine | Digital Twin State Machine — OOD Triggers | `team/twin_states.md` | — | `ab549ec2…` |
| team | packaging | Tauri Forensic Packaging — Sidecar & Shell | `team/tauri_forensic_packaging.md` | — | `6bc4a860…` |
| team | release-audit | **VVU SEARM CELL 07 Release — Honest Audit** | `team/cell07_release_audit.md` | — | `1b392acd…` |
| script | verifier | ✅ Canonical VVU-CHAIN-v1 Verifier (Task 1) | `scripts/verify-chain.js` | — | (file) |
| script | component | ✅ Hardened POPIA Consent Modal (Task 2) | `scripts/POPIAConsentModal.tsx` | — | (file) |
| script | blender | ✅ Cycles PBR Bake Stripper (drift #3) | `scripts/kitbash_stripper.py` | — | (file) |

## Drift Flags Status (2026-11-06T23:50Z — post CELL 07 audit)

> The CELL 07 release message claimed "fixes the 6 drift flags immediately."
> The shipped artefacts fix **0 of 6**. The README is honest; the release
> message is not. Full audit in `team/cell07_release_audit.md`.

### ✅ RESOLVED (5 of 6 — by prior work, NOT by CELL 07)
- ✅ **#1 WORM hash drift** — canonical `scripts/verify-chain.js` shipped (Task 1). ⚠ But CELL 07 introduced a **5th** non-canonical format — see below.
- ✅ **#2 POPIA consent stub** — `scripts/POPIAConsentModal.tsx` hardened (Task 2). ⚠ CELL 07 did NOT ship this file.
- ✅ **#3 Kitbash texture baking** — **RESOLVED 2026-11-07T00:25Z.** `scripts/kitbash_stripper.py` (401 lines, Python syntax verified) now performs a real Cycles PBR bake (basecolor/roughness/normal/emissive/ao/metallic) with fail-closed modes + SHA-256 manifest. ⚠ Cannot live-test (no Blender in sandbox) — `[VERIFY]` on first real bake.
- ✅ **#4 TelemetryNode type drift** — unified with `position?`.
- ✅ **#5 OpenMapTiles 3D loader** — `initOpenMapTiles3D()` exists.

### ⚠ Still open / escalated (3 items)
- ⚠ **#1 ESCALATED — 5TH hash format.** CELL 07 `verify_chain_local.py` uses `json.dumps(sort_keys=True)` (not RFC 8785 JCS), `hash`/`prev_hash`/`sequence` fields (not `source_hash`/`chain_hash`), genesis `"0"*64` (not `2cb11cee…`), NO domain separation, NO Ed25519. **5 formats now exist; only `scripts/verify-chain.js` is canonical.** See `team/crypto_ledger.md` + `team/cell07_release_audit.md`.
- ⚠ **#6 `warehouse_local.glb` provenance — ESCALATED TWICE.** (a) KitBash3D warehouse PNG uploaded. (b) **CELL 07 ships `ux3d_industrial_robot.glb` — CC-BY-NC BANNED per `org/licenses.md` §2.** Direct licence violation in the release artefact. `6_axis_industrial_robot_arm.glb` provenance also `[VERIFY]`. See `team/cell07_release_audit.md` + `org/licenses.md` §4b.
- ⚠ **CELL 07 message vs shipped mismatch** — the user's message showed `verify_chain_local.py` (with `canonicaljson`+`ed25519`), `POPIAConsentModal.tsx`, `kitbash_stripper.py`, `run_e2e.sh` — NONE of these are in the zip except a DIFFERENT, simpler `verify_chain_local.py`. The Rust bridge (`lib.rs`) IS present and well-secured (fixed-command allowlist).

### ✅ Remediation #4 complete (2026-11-07T00:05Z) — Three.js vendored for offline
- ✅ **Three.js CDN dependency RESOLVED.** Both twin HTMLs (`public/twin/isuzu-industrial-twin.html` + `public/human-twin/index.html`) now load Three.js r160 from local `public/twin/vendor/three/` (4 files: `three.module.js` 1.27 MB + `GLTFLoader.js` 108 KB + `OrbitControls.js` 30 KB + `BufferGeometryUtils.js` 32 KB transitive dep). Importmaps updated. **Agent Browser verified: both twins render with canvas, zero unpkg requests, zero console errors.** Lint clean. The CELL 07 release HTMLs have the same CDN dependency — same vendoring pattern applies there.

### Additional open items
- ⚠ `GodViewSchematic2D` duplicate `position` keys in DEFAULT_NODES.
- ⚠ `UnifiedForensicShell` WORM hash is `btoa()`, not SHA-256.
- ⚠ OOD threshold `τ` undefined numerically.
- ~~CELL 07 HTML loads Three.js from CDN~~ — ✅ pattern demonstrated on my project's twins; CELL 07 needs the same treatment.

## Loading Protocol (progressive)
1. **Always in context:** this `MEMORY.md`.
2. **Always in context:** `org/agents.md`, `org/licenses.md`, `org/ai_safety_lifecycle.md`.
3. **Loaded on demand:** the `team/` file(s) whose domain the task touches.

## Write Protocol (team/ files only)
Org files read-only. Team files: every write MUST (1) read current body, (2) verify `precondition` = current `content_hash`, (3) compute `newHash = SHA256(new_body)`, (4) stamp `previous_hash`/`content_hash`/`precondition`/`updated_at`/`attributed_to`, (5) update THIS index. Reversible via git. Only the WORM chain is non-reversible.

## Portability
```bash
tar -czf searm-estate.tar.gz -C searm-estate .
tar -xzf searm-estate.tar.gz -C searm-estate
```

## Provenance
- **Initial install (2026-11-06T20:16Z):** 7 human-authored files.
- **Fattening (2026-11-06T20:40Z):** 4 team files expanded; 5 new team dossiers.
- **ISO/PAS 8800 integration (2026-11-06T21:20Z):** `org/ai_safety_lifecycle.md`; `org/agents.md` v1.7.0; `team/twin_states.md` + `team/tauri_forensic_packaging.md` new.
- **Task 1 + Task 2 (2026-11-06T23:10Z):** canonical `scripts/verify-chain.js` (RFC 8785 JCS + Ed25519, 5 failure modes verified); hardened `scripts/POPIAConsentModal.tsx` (fail-closed, no pseudo-sig).
- **CELL 07 audit (2026-11-06T23:50Z):** `VVU_SEARM_CELL07_RELEASE.zip` extracted + audited. New `team/cell07_release_audit.md` records: (a) shipped `verify_chain_local.py` is a 5th non-canonical hash format (drift #1 escalated); (b) `ux3d_industrial_robot.glb` is CC-BY-NC banned (drift #6 escalated — licence violation in shipped artefact); (c) POPIA + kitbash_stripper + run_e2e.sh from the message are NOT in the zip; (d) Rust bridge IS present and well-secured; (e) README is honest about limitations. `org/licenses.md` §4 expanded with 4a/4b/4c provenance flags. `team/crypto_ledger.md` + `team/forensic_frontend.md` updated. No estate content fabricated — every observation grounded in the extracted zip contents.
