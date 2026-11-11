# Staged Execution Plan — VVU Pilot Readiness

## Stage 0 — Baseline and Repository Unification
**Objective:** Establish a single, authoritative codebase.
- Inventory all remotes and branches (vvu-searm-estate, vvu-vision-allignment, vvu-control, replit-agent, searm-integration).
- Identify the SEARM Core (WORM ledger, watchdog, daemons, Tauri bridge) as the canonical base.
- Cherry-pick substrate engine, MI300X stack, CF-INT conformance suite, and targeted validation pipeline onto the base.
- Resolve dual-license boundaries (tsconfig.oss.json vs tsconfig.commercial.json) for every shared file.
- **Criteria:** `git status` clean; no force-push; CI runs end-to-end on the unified branch.

## Stage 1 — CI and Conformance Green
**Objective:** Prove the unified branch builds and tests.
- Run `npm run lint` (0 errors), `tsc --noEmit` (0 errors), substrate tests (19 pass), Bayesian tests, CF-INT suite (42/42).
- Run validation pipeline (`validation/scripts/run-pipeline.sh`) in CPU mode; capture results.json.
- **Criteria:** All steps PASS or explicitly documented WARN; no fabricated results.

## Stage 2 — Security and Secret Hygiene
**Objective:** Eliminate exposure risk before any client contact.
- Rotate the revoked Cloudflare token; create a read-only replacement; update `.env` (never commit).
- Verify `.tools/` and `.env` remain gitignored.
- Audit for client identifiers in any file destined for `tmp-public-repo/`.
- **Criteria:** `git ls-files` contains no secret files; `check:headers` passes.

## Stage 3 — Model Training and Validation Pipelines
**Objective:** Validate inference on real (or synthetic physics) data.
- Run substrate engine tests (19) with real sensor fixtures where available.
- Train/validate Bayesian confidence scorer; record posterior metrics.
- Execute MI300X TEE pipeline in sandbox (CPU fallback acceptable); document gaps.
- Run targeted validation pipeline per prospect using their sourced metrics; regenerate packages with real timestamps.
- **Criteria:** Each run produces a reproducible artifact under `validation/results/<timestamp>/` or `deliverables/targeted/`; timestamps reflect actual generation time.

## Stage 4 — POPIA and Legal Compliance Verification
**Objective:** Confirm regulatory posture before pilot.
- Verify tombstone protocol (§24) on test data; confirm 60-minute destruction of raw biometrics.
- Review TOS/POPIA artifacts (B.01) with legal; no regeneration without approval.
- Confirm consent basis (OPT_IN / EXISTING_CUSTOMER / NONE) handling in outreach.
- **Criteria:** Documented test evidence; no client data in logs or public repos.

## Stage 5 — NDA-Safe Public Exposure
**Objective:** Prepare public-facing materials.
- Strip client identifiers from any file moved to `tmp-public-repo/`.
- Confirm with user before moving files.
- Publish only generic frameworks and synthetic examples.
- **Criteria:** User explicit approval; no NDA-protected names in public paths.

## Stage 6 — Pilot Partner Onboarding
**Objective:** Convert prospects to signed pilots.
- Send targeted validation packages as outreach attachments (dry-run first).
- Obtain signed pilot agreements (B.01) with real consent basis.
- Track via WORM ledger events; no UPDATE/DELETE.
- **Criteria:** Signed agreement on file; WORM event recorded; human approval before any real send.

## Cross-Cutting Rules
- Inspect before writing; plan before executing; verify before committing.
- Never fabricate results, client names, or metrics.
- Never force-push or hard-reset without explicit approval.
- Keep `.tools/` gitignored; verify after tooling changes.
- End every task with the 5-point communication contract.

## Appendix A — Model Training Validation Detail
- **Substrate Engine (src/lib/substrate/engine.ts):** CellRegistry, FormulaEvaluator, NTNRouter, SubstrateEngine. Fail-closed #REF! = SENSOR_ABSENT. 19 tests.
- **Bayesian Confidence (src/lib/bayesian/confidence.ts):** Beta-Binomial posterior; circuit breaker threshold default 0.95.
- **MI300X Pipeline (mi300x/):** SEV-SNP TEE attestation, VRAM manager, vLLM FP8, acoustic FFT bridge. Sandbox runs CPU fallback; gaps documented.
- **Acoustic Forward Model:** Synthetic data from exponential decay physics; amortized GP inference.

## Appendix B — Validation Package Generation
- Generator: `validation/scripts/run-targeted-pipeline.sh`.
- Inputs: client CSV (record_id, source_metric, client_value, vvu_inference, confidence).
- Outputs: framework.json, comparison.csv, report.pdf, README.md, zip.
- Must keep folder and zip in sync; timestamp = real generation time.

## Appendix C — CI Workflow Checklist
- `.github/workflows/ci.yml`: CF-INT conformance (42 checks) via `node tests/conformance/cf-int-suite.mjs`.
- `.github/workflows/vvu-build.yml`: Next.js build, typecheck, lint.
- `.github/workflows/deploy.yml`: founder-manual deploy gate (lint, golden-rule, boundaries).
- `.github/workflows/validation-002.yml` and `validation-002-release.yml`: evidence pipeline.

## Appendix D — Communication Contract (Mandatory)
Every task ends with:
1. What changed (file list, one line each)
2. What you verified (exact commands + outcomes)
3. What you did NOT verify, and why
4. Rule constraints applied
5. Explicit questions where ambiguous
