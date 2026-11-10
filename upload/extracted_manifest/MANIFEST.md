# VVU / Bioteknik Twin — Manifest, Gap Analysis, Plan and Process

Status date: 2026-10-25. Every "verified" entry below was checked against the uploaded archives or by running the code in the container. Entries marked "described" appear only in earlier chat text and are not present in any upload.

---

## 1. Manifest: what we have

### 1A. `vvu-l1-l3.zip` — Tier 2 Python package and TypeScript client

| Component | Files | Status |
|---|---|---|
| L1 edge ingestion (validate, sequence, classify, durable queue) | `vvu_tier2/l1.py`, `queue.py` | Verified present; tested |
| L2 provenance (RFC 8785 JCS, SHA-256 chain, Merkle checkpoints, verify) | `vvu_tier2/l2.py`, `jcs.py` | Verified present; tested |
| L3 pure reducer (five-state precedence, freshness, 72 h baseline gate) | `vvu_tier2/l3.py`, `signals.py` | Verified present; tested |
| Glue and servers (ingest :4842, projection :4840, verify API :4841) | `runtime.py`, `server.py`, `config.py`, `obs.py`, `timeutil.py` | Verified present; server not run live in this session |
| Schemas (frame, ledger event, twin state) | `schemas/*.json` | Present; one test needs `jsonschema` |
| Sim source | `tools/sim_source.py` | Present; not run in this session |
| TypeScript client (reducer, socket) | `client/twinState.ts`, `TwinSocket.ts`, `twinState.test.ts` | Verified: 8 Node tests pass (Node 22.22.2) |
| Config and docs | `config.example.json`, `README.md`, `pyproject.toml` | Present |

Test status in this session: **59 of 60 Python tests pass. 1 errors** (`test_projection_matches_json_schema`) because `jsonschema` is not installed in the container. This is an environment gap, not a logic failure, but it means the earlier "60 pass" claim was not reproduced here. Install `jsonschema` and rerun to close it.

Known limits declared by the package itself (9 items, in its README): tamper evidence rather than prevention, optional in-process signing with no HSM/KMS, no mTLS, single SQLite writer not load-tested, and the `4840` port conflict resolved to `4842/ingest`.

### 1B. `universal-3d-spatial-twin.zip` — Spatial twin front end (AI Studio export)

| Component | Files | Status |
|---|---|---|
| App shell and UI panels | `src/App.tsx`, `components/*.tsx` (Bioteknik sidebar, right rail, mobile dock, HUDs, modals, timeline) | Present |
| 3D engine | `src/engine/TwinScene.tsx`, `IsometricScene.tsx`, `proceduralModels.ts`, `proceduralTextures.ts`, `FullBodyTwin.tsx` | Present |
| VR surface | `src/engine/VRSessionChamber.ts` | Present, but it is a Three.js scene with floating canvas slabs. **No WebXR** (no `navigator.xr`, no XR session anywhere in `src`) |
| Predictive watchdog (TS) | `src/services/predictiveWatchdog.ts` | Present. Contains a DFT, but see defects in §3 |
| Predictive watchdog (Python) | `scripts/vvu_predictive_watchdog.py` | Present; separate implementation, not run here |
| Ledger (client) | `src/services/wormLedger.ts` | Present. **Stores the chain in `localStorage`**, not in the Tier 2 ledger |
| Outbox | `src/services/outboxDb.ts`, `temporalManager.ts`, `crypto.ts` | Present; falls back to `localStorage` |
| Telemetry | `src/services/telemetryStream.ts` | Present. **No endpoint found in the file** (no URL matched) |
| Types | `src/types/twin.ts` | Present |
| Backend | `schema.prisma` (models incl. `WormLedgerRecord`), `package.json` lists Express, `@google/genai` | **Declared but unused**: no Prisma client, Express server, or Gemini call found in `src`. No `server.ts` in the archive |
| Config | `.env.example` (Gemini key, APP_URL), `vite.config.ts`, `package.json` scripts | Present; template only |
| Docs | `README.md` | AI Studio boilerplate; no project-specific run instructions |
| Binary assets | `public/assets/aistudio/*` (two pasted assets, ~35 KB and ~42 KB) | Present; purpose not documented |

Not run in this session (no `npm install` performed). `bun.lock` is present but the scripts use `vite`.

### 1C. Described in chat, not in any upload

| Item | Where it appeared | Status |
|---|---|---|
| KCL parametric lathe script (vascular graft, ±0.005 mm) | Pasted message | Described. No KCL compiler present. Geometry is a specification |
| PBR hydrogel material (`MeshPhysicalMaterial`) | Pasted message | Described. Not in `src` |
| Project Aria trajectory mapper | Pasted message | Described. Not in `src`. Sets `status: 'PROVEN'` on the client, and targets `:4840`, which conflicts with the Tier 2 contract |
| `vvu_suite_cli.py verify-chain` | Pasted message | Described. Not in either upload. The sample "PASSED_VERIFIED" block was a template |
| WebXR immersive config | Pasted message | Described. Not built |
| Bioteknik predictive UI panel | Pasted message and uploads | Partly built (FFT section renders); values are hardcoded for demo (see §3) |

---

## 2. Target state: what we want

1. **Trustworthy predictive panel.** FFT results are computed from input data, and the UI shows only computed values, gated by the Tier 2 authority rules.
2. **One ledger.** The spatial twin writes to and verifies against the Tier 2 ledger, not `localStorage`.
3. **One telemetry path.** Sources send raw frames to `:4842/ingest`. The renderer receives projections from `:4840/telemetry`. The client never assigns `PROVEN`.
4. **Aria spatial input.** Egocentric pose frames enter as `SIMULATED` or real sources through the same ingest contract, with L3 deciding state.
5. **Immersive view.** A WebXR session that renders the same projected state, with fail-closed visuals when data is stale or missing.
6. **Vascular graft asset.** A real, compiled geometry with measured tolerance, rendered with a PBR material that matches the verified state.
7. **Reproducible build.** Both codebases install, test, and run from documented commands.

---

## 3. Gap analysis: delegated vs required

"Delegated" means a component already exists and is assigned to the job. "Required" means the work needed to reach the target and not yet assigned to anything.

| # | Target | Delegated to (exists) | Required (not yet delegated) | Severity |
|---|---|---|---|---|
| G1 | Computed FFT | `executeFourierAnalysis` in `predictiveWatchdog.ts` | Replace the constant `k * 2.8` with `k * fs / N`; derive `fs` and `N` from input; add a test with a known sine | High |
| G2 | No fabricated values in ledger | `App.tsx` `handleTriggerSuspensionMorph` writes the ledger | Remove hardcoded `fft_peak_hz: 14.8`, `failure_probability: 0.87`, `threshold_hz: 6.0`. Write only computed results. Tag demo data `SIMULATED` | **Critical** |
| G3 | One threshold rule | Code uses a 50 % deviation rule | Align the UI, ledger, and Python watchdog on one rule derived from baseline | High |
| G4 | Probability is computed | Hardcoded `0.87` and `0.12` in `predictiveWatchdog.ts` | Either compute from a model or remove the number and show the verdict only. The predictive model itself is a research hypothesis and should not produce a probability yet | High |
| G5 | Ledger is Tier 2 | Tier 2 ledger and verify API (`:4841`) exist | Replace `wormLedger.ts` `localStorage` with HTTP calls to the Tier 2 API, or with `TwinSocket`. Keep a local cache marked non-authoritative | High |
| G6 | Telemetry path | `TwinSocket.ts` and `twinState.ts` exist in the Tier 2 client | Replace `telemetryStream.ts` with `TwinSocket` pointed at `:4840/telemetry` | High |
| G7 | Client never assigns PROVEN | L3 is the sole state authority; client reducer rejects unverified PROVEN | Remove `status: 'PROVEN'` from any source-side code (Aria mapper, `App.tsx` `setStatus('PROVEN')`) | High |
| G8 | Source ingest contract | `:4842/ingest` and `tools/sim_source.py` | Write a real source adapter; define the frame schema for Aria pose (`telemetry.frame.v1`) | Medium |
| G9 | Aria spatial input | Described trajectory mapper | Obtain Aria data access (device or dataset); build adapter. **Blocked on external access** | Medium |
| G10 | WebXR | `VRSessionChamber.ts` (Three.js scene) | Add `VRButton`/XR session, controller input, and XR-safe render loop; reuse the projected state. Test on a real headset or emulator | Medium |
| G11 | Predictive panel finished | FFT section exists in `FullBodyTwin.tsx` and `BioteknikSidebar.tsx` | Bind to computed values; show INCONCLUSIVE when baseline is missing; remove hardcoded text such as "Probability: 87%" | Medium |
| G12 | Vascular graft geometry | Described KCL script | Choose a real CAD/mesh toolchain (e.g. OpenCascade, Blender Python, or CadQuery) and generate the GLB. Measure tolerance from the output mesh, not from the parameter | Medium |
| G13 | PBR graft material | Described `MeshPhysicalMaterial` snippet | Implement in the scene once G12 produces a real mesh | Low (blocked by G12) |
| G14 | Backend decision | Prisma schema, Express and Gemini declared in `package.json` | Decide: keep (wire Prisma as a mirror of the Tier 2 ledger) or remove. Currently dead dependencies | Medium |
| G15 | Reproducible build | Tier 2: stdlib + `websockets`. Spatial twin: `package.json` | Install `jsonschema`; run `npm install` and `npm run lint`; write a run section in the spatial twin README; pin Node ≥ 22.6 | Medium |
| G16 | Medical / regulatory | None | A patient-specific implantable vascular graft is a regulated medical device. No regulatory path, clinical validation, or biocompatibility data exists in the uploads. **Needs a qualified human regulator. Out of scope for this build; the UI must not present graft output as clinical fact** | **Critical (gate)** |
| G17 | Ledger verification command | Tier 2 verify API and `ledger.event.v1` | Provide the CLI, or document the API call that replaces `vvu_suite_cli.py` | Low |

### Summary of the gap

- **Delegated and mostly built:** the Tier 2 pipeline (L1–L3, client reducer), the 3D engine, the FFT UI, and the VR scene shell.
- **Built but wrong:** FFT frequency math, hardcoded values written to the ledger, client-side `PROVEN`, the localStorage ledger.
- **Not built:** WebXR, Aria adapter, graft mesh, PBR graft material, the bridge from spatial twin to Tier 2.
- **Blocked by people or access, not code:** Aria data, regulatory path for the graft (G16).

---

## 4. What I will do

Work proceeds in phases. Each phase has a gate. I will not start a phase until the previous gate passes.

**Phase 0 — Baseline (this document).** Done once you accept it.

**Phase 1 — Stop the false data (G1, G2, G3, G4, G7).**
- Rewrite the DFT in `predictiveWatchdog.ts` with the correct frequency mapping. Add unit tests with synthetic sines at known frequencies.
- Remove every hardcoded measurement from `App.tsx` and `predictiveWatchdog.ts`. Demo mode writes events tagged `SIMULATED` and cannot produce `PROVEN`.
- Align the threshold rule across TypeScript and Python.
- Remove client-side `setStatus('PROVEN')` and make the status derive from the reducer.
- Gate: no literal measurement values remain in the repo outside tests; FFT tests pass on known inputs.

**Phase 2 — One ledger and one telemetry path (G5, G6, G8, G15).**
- Install `jsonschema` and the spatial twin's dependencies. Confirm both suites run.
- Start the Tier 2 server and point the spatial twin at it using `TwinSocket` and the verify API. Keep `localStorage` only as a labelled cache.
- Gate: an end-to-end run where sim frames appear in the UI with L3 state, the ledger verifies over HTTP, and a killed source produces `DISCONNECTED`.

**Phase 3 — Predictive panel (G11).**
- Bind the panel to computed values. Show INCONCLUSIVE when the baseline is missing, with the reason.
- Gate: panel shows no value that is not produced by the watchdog; screenshots of each state recorded.

**Phase 4 — Source adapters (G8, G9).**
- Build the `telemetry.frame.v1` adapter for Aria. If Aria data is not available, build against a recorded sample and mark it `SIMULATED`.
- Gate: Aria-shaped frames traverse ingest → L3 → UI with no client-assigned state.

**Phase 5 — WebXR (G10).**
- Add an XR session entry point to `VRSessionChamber.ts`. Render the same projected state. Fail closed when the session is not `PROVEN`.
- Gate: session starts on a WebXR-capable device or emulator; stale data shows the blocked state.

**Phase 6 — Graft geometry and material (G12, G13).**
- Choose a toolchain, generate the mesh, measure its dimensions, and record the measured tolerance.
- Apply the PBR material only after the mesh exists.
- Gate: measured dimensions reported from the mesh file, not from the parameter; the render is labelled "research visualisation, not clinical".

**Phase 7 — Decisions and cleanup (G14, G17).**
- Keep or remove Prisma, Express, and Gemini. Document the verify command.

**Not in my scope:** G16. I will flag it in every output that touches the graft and will not describe the graft as clinically valid.

---

## 5. Process to succeed

### 5.1 Decisions I need from you before Phase 2

1. **Which spatial twin is the front end:** this AI Studio export, or another codebase?
2. **Aria access:** device, dataset, or do we proceed on recorded samples only?
3. **Backend:** keep the Prisma schema as a mirror of the Tier 2 ledger, or remove it?
4. **Graft regulatory path:** who is the qualified reviewer, and is graft output to remain a research visual only?
5. **Node and Python versions** to pin (Node ≥ 22.6 confirmed working; Python version not yet recorded).

### 5.2 Definition of done (per phase)

- Code change committed to a versioned copy (no silent edits to uploads).
- Tests added for the change; full suite run and output recorded.
- No literal measurement values in production paths.
- README section updated for anything runnable.
- A short evidence note: command run, output, and the file hashes of the changed files.

### 5.3 Verification rules

- A result is reported as verified only if the command was run in the container and its output is quoted.
- Expected-output blocks are labelled as expected, never as observed.
- Any number in the UI must trace to a computed field or be labelled `SIMULATED` or `DEMO`.

### 5.4 Risks

| Risk | Effect | Mitigation |
|---|---|---|
| Demo values leak into the ledger | False evidence is verifiable | Phase 1 gate; tests that fail on literal measurements |
| Two watchdog implementations diverge | Different verdicts for the same input | Single rule, shared test vectors for TS and Python |
| `localStorage` ledger trusted as authoritative | Local tampering undetected | Phase 2 replaces it; label cache non-authoritative |
| Graft output read as clinical | Patient harm | G16 gate; visual labels; no clinical claims in UI |
| Single SQLite writer under load | Dropped or delayed frames | Soak test before SLO commitments (Tier 2 known limit 9) |
| Tamper evidence mistaken for prevention | False trust in ledger | Export checkpoint roots to an independent domain (Tier 2 known limit 1) |

### 5.5 What "success" means

- **Minimum success (Phases 1–3):** the predictive panel shows computed, ledger-backed values and fails closed. No fabricated evidence exists in the repo.
- **Full success (Phases 1–5):** the spatial twin runs on the Tier 2 pipeline, Aria-shaped input flows through L3, and a WebXR session renders verified state.
- **Graft success (Phase 6):** a measured mesh exists and its dimensions are reported from the file. Clinical success is outside this document and requires G16.
