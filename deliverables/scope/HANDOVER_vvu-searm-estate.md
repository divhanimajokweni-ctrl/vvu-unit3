# Handover — vvu-searm-estate (Estate I · Doctrine)

```
┌────────────────────────────────────────────────────────────────────┐
│  estate   : I · Doctrine                                           │
│  repo     : vvu-searm-estate                                       │
│  duty     : the physics, the proof, the skills, the memory         │
│  punchline: "Make physical reality rendered differently. Provably."│
└────────────────────────────────────────────────────────────────────┘
```

> **READ FIRST:** `searm-estate/org/UNIFIED_CORE_PUNCHLINE_CONSTITUTION.md`
> This handover is a map, not a substitute for the constitution.

---

## Repository Identity

| field            | value |
|---|---|
| name             | `vvu-searm-estate` |
| url              | `https://github.com/divhanimajokweni-ctrl/vvu-searm-estate` |
| role             | Estate I · Doctrine (LOCAL) |
| current head     | `afc7ec5` |
| branch           | `main` |
| top commit       | `feat(surfaces): wire real provider tokens — Cesium 3D photoreal + Google Street View` |
| working tree     | `/home/z/my-project` (the doctrine repo root) |
| doctrine subtree | `/home/z/my-project/searm-estate/` |

---

## What Lives Here

This is the source of truth for what the system may and may not do to physical reality.

- **`searm-estate/`** — the doctrine subtree:
  - `MEMORY.md` — the estate memory index (read first after the constitution).
  - `skills/` — **18 skills** (12 SEARM + 6 Photoreal). Every agent ingests these.
  - `org/` — constitutions: the unified constitution plus the three it preserves
    (`CONSTITUTION.md`, `RUNNER_CONSTITUTION.md`, `RELEASE_CONSTITUTION.md`), plus
    `agents.md`, `licenses.md`, `ai_safety_lifecycle.md`.
  - `team/` — 13 dossiers (architecture, crypto proofs, secrets scaffold, hardware,
    physical rig, platforms, frontend, asset pipeline, edge runtime, state machine,
    packaging, release audit).
  - `docs/` — `MASTER_BLUEPRINT.md`.
  - `scripts/` — `verify-chain.js` (canonical verifier), `POPIAConsentModal.tsx`,
    `kitbash_stripper.py`.
- **`src/app/page.tsx`** — the 6-tab dashboard surface.
- **`public/twin/surfaces/`** — 19 surfaces, including the two new ones:
  - `cesium-estate-3d.html` (Cesium 1.147, vendored locally, ~13 MB)
  - `streetview-gqeberha.html` (Google Street View at Bird Street)
- **`public/twin/vendor/`** — all renderers vendored locally, never CDN-fetched:
  - `maplibre-gl/`
  - `three/`
  - `cesium/`
- **`.env`** — gitignored; wired with real provider tokens
  (`NEXT_PUBLIC_CESIUM_ION_TOKEN`, `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`). **Never commit.**

---

## Current State

- `main` is the working branch and is clean at `afc7ec5`.
- The two new photoreal surfaces (Cesium 3D, Street View) are committed and
  browser-verified (`loaderHidden=true`, `canvas=true`, ~430 KB render).
- The uploaded React component `StreetViewController.tsx` is **preserved** in place; the
  HTML surface is the active implementation, the React component remains available.
- The `.env` is gitignored and **not** committed — confirmed.
- The estate token baked into the remote URL still works; the `GITHUB_ORG_TOKEN` in `.env`
  is **expired** (HTTP 401) and is local-only.

### Local-only (not on remote)
- The `.env` file itself (by design — it is gitignored).
- Any uncommitted scratch under `/tmp` — treat `/tmp` as non-durable (a prior local-only
  branch was lost this way; see the executive report).

---

## How To Work In This Repo

1. **Read the constitution first.** `searm-estate/org/UNIFIED_CORE_PUNCHLINE_CONSTITUTION.md`.
2. **Read the memory second.** `searm-estate/MEMORY.md`. It is the index of everything
   else; load team dossiers on demand, never the whole store.
3. **View-first rule.** On every surface, asset view, twin, or map: the view takes center
   stage. No logs, alerts, receipts, or data-heavy text mixed into a view. Views and data
   are separate surfaces.
4. **No-Primitives Law.** Never guess, interpolate, or fabricate physical data. If a
   sensor fails, fail closed and emit a signed `SENSOR_ABSENT` receipt. Absence is a
   first-class state, not an error to paper over.
5. **WORM chain is canonical.** The only canonical verifier is
   `searm-estate/scripts/verify-chain.js` (RFC 8785 JCS + Ed25519, genesis
   `2cb11cee5df36b64...`, domain separation `VVU-SOURCE-v1` / `VVU-CHAIN-v1`). Any other
   hash format is drift.
6. **`.env` is gitignored.** Never commit it. Never echo its values, even through a
   redactor — print key *names* with a presence flag, not the values. (A multi-line
   Cloudflare block previously slipped a single-line redactor; see the executive report.)
7. **Preservation Law.** Do not decide what to kill or what to merge. Preserve and unify.
   Commit, push, and deploy are separate approval gates.
8. **Vendored renderers stay vendored.** `maplibre-gl`, `three`, and `cesium` live under
   `public/twin/vendor/`. Do not swap them for CDN `<script>` tags.

---

## Open Items

Drift flags recorded in `searm-estate/MEMORY.md` (post CELL 07 audit). The honest summary:

| # | item | status |
|---|---|---|
| 1 | **5th hash format.** CELL 07 `verify_chain_local.py` uses `json.dumps(sort_keys=True)` (not RFC 8785 JCS), `hash`/`prev_hash`/`sequence` fields (not `source_hash`/`chain_hash`), genesis `"0"*64` (not `2cb11cee...`), no domain separation, no Ed25519. Five formats now exist; only `scripts/verify-chain.js` is canonical. | `[DRIFT — ESCALATED]` |
| 2 | **`warehouse_local.glb` provenance.** KitBash3D warehouse PNG uploaded; CELL 07 ships `ux3d_industrial_robot.glb` which is **CC-BY-NC banned** per `org/licenses.md` §2. `6_axis_industrial_robot_arm.glb` provenance also `[VERIFY]`. | `[DRIFT — LICENCE]` |
| 3 | **CELL 07 message vs shipped mismatch.** The release message named `verify_chain_local.py` (with `canonicaljson`+`ed25519`), `POPIAConsentModal.tsx`, `kitbash_stripper.py`, `run_e2e.sh`; none are in the zip except a different, simpler `verify_chain_local.py`. The Rust bridge (`lib.rs`) IS present and well-secured. | `[DRIFT — AUDIT]` |
| 4 | `GodViewSchematic2D` duplicate `position` keys in `DEFAULT_NODES`. | `[DRIFT]` |
| 5 | `UnifiedForensicShell` WORM hash is `btoa()`, not SHA-256. | `[DRIFT]` |

> The CELL 07 release message claimed "fixes the 6 drift flags immediately." The shipped
> artefacts fix **0 of 6**. The README is honest; the release message is not. Full audit
> in `searm-estate/team/cell07_release_audit.md`.

---

## Who To Ask

- **Architect / owner:** `@divhanimajokweni` (the human architect).
- Merge, kill, relocate, and deploy decisions are the owner's, never the agent's.
- When ownership or destination is unclear: stop and ask. Do not guess.

---

## Read First

1. `searm-estate/org/UNIFIED_CORE_PUNCHLINE_CONSTITUTION.md` — the one spine.
2. `searm-estate/MEMORY.md` — the estate memory index.
3. `searm-estate/team/cell07_release_audit.md` — before touching any CELL 07 artefact.

---

*Preserve the work. Unify the narrative. Fail closed if uncertain.*
