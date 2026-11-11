# Handover — vvu-control (Estate III · Discipline)

```
┌────────────────────────────────────────────────────────────────────┐
│  estate   : III · Discipline                                       │
│  repo     : vvu-control                                            │
│  package  : vvu-earth-tech                                         │
│  duty     : the Golden Rule, the dual licence, the boundary, bridge│
│  punchline: "Never adopt a dependency for what a few lines build." │
└────────────────────────────────────────────────────────────────────┘
```

> **READ FIRST:** `.github/PULL_REQUEST_TEMPLATE.md`, then the `README.md` on the
> `searm-integration` branch. This handover is a map, not a substitute for those.

---

## Repository Identity

| field         | value |
|---|---|
| name          | `vvu-control` |
| url           | `https://github.com/divhanimajokweni-ctrl/vvu-control` |
| role          | Estate III · Discipline (CORE INFRASTRUCTURE) |
| package name  | `vvu-earth-tech` |
| branches      | `main`, `backup/pre-wipe`, `replit-agent`, `v0/*`, `dependabot/*`, **`searm-integration` (new)** |
| recent commit | `97857ee` on `main` (canonical `VVU-CHAIN-v1` engine + 6 agent files) |

---

## What Lives Here

This is the core infrastructure. It enforces the engineering discipline that keeps the
other two estates honest, lean, and legally separable.

- **The Golden Rule.** *Never adopt a dependency for what a few lines can build.*
  Enforced in CI by `golden-rule-checker.js`. The `golden-rule-review` label is
  auto-applied by Dependabot; manually-added deps require the label and a ping to
  `@divhanimajokweni`.
- **Dual licensing.**
  - `tsconfig.oss.json` — `rootDir: ./open-source`, includes `air-kernel` +
    `epistemic-runtime` + `shared/`. Apache-2.0. Auditable.
  - `tsconfig.commercial.json` — `./commercial/`. Licensed separately.
  - The OSS build **cannot** resolve `@vvu/commercial/*` (it maps to a blocked path); the
    commercial build can.
- **Boundary enforcement.** `scripts/enforce-boundaries.sh` (exit 0) guards repository
  boundaries. Control-app code stays in `vvu-control`; migration-app code stays in the
  verified migration repo. Do not copy an entire project, duplicate source trees, or
  commit a ZIP/archive as a substitute for integrating contents.
- **Dashboard panel validation.** Every dashboard JSON in `dashboards/` must pass
  `scripts/dashboard-panel-validator.mjs` (exit 0). The one intentional broken fixture
  (`dashboards/water-infrastructure.json`) must NOT be "fixed" — it is a negative test.
- **The WhatsApp bridge.** `whatsapp-bridge/` — `whatsapp-web.js` with HMAC-signed event
  fan-out to Slack and Linea. Allowlist-only senders. Rate-limited. Persistent workspace
  storage. Pluggable adapters. Designed for Replit.
- **The PR constitution.** `.github/PULL_REQUEST_TEMPLATE.md` — every PR states: Golden
  Rule check, dashboard impact, license impact, testing evidence (actual commands +
  results), and the pre-merge checklist.
- **The canonical engine.** The `vvu-searm-core` engine rebuilt to `VVU-CHAIN-v1` spec
  (genesis `2cb11cee5df36b64...`, domain separation `VVU-SOURCE-v1` / `VVU-CHAIN-v1`,
  `source_hash` / `chain_hash`, Ed25519). 10 files, 2,881 insertions, commit `97857ee`.

---

## Current State

- **`main` is stable.** The canonical engine and the 6 agent files
  (`GitHubAdapter.ts`, `AssetImportEngine.ts`, `specToCommandCenter.js`, `dev_agent.py`,
  `security_agent.py`, `bundle_vault.py`) are on `main` at `97857ee`.
- **`searm-integration` is NEWLY PUSHED** with the doctrine layer:
  - the unified constitution
  - 3 existing constitutions
  - 4 team dossiers
  - `MEMORY.md`
  - `README.md`
  - (10 files total)
- **Honest disclosure:** the original local `searm-integration` branch was lost when
  `/tmp` state was wiped (not on remote, not in any reflog). The branch now on the remote
  is a **fresh** cut from `main` with the doctrine layer re-added from verifiable
  sources. The intent is preserved; the exact diff of the lost branch is not. GitHub
  offers a PR link for owner review. (See `EXECUTIVE_REPORT.md`.)

---

## How To Work In This Repo

1. **Golden Rule.** Every PR either adds no dependency, or justifies the dependency in
   writing (what it does, why hand-rolling is impractical, bundle cost). No exceptions.
2. **Dual licence, two tsconfigs.** `tsconfig.oss.json` (Apache-2.0, `open-source/`) and
   `tsconfig.commercial.json` (`commercial/`). What goes in the public repo vs the private
   repo is a constitutional decision, never an accident. The OSS build must not resolve
   `@vvu/commercial/*`.
3. **Boundary enforcement.** `scripts/enforce-boundaries.sh` (exit 0) must hold. Do not
   copy an entire project or commit a ZIP as a substitute for integration.
4. **No `bun run build` in CI.** Build is a founder-only manual step. No PR may introduce
   `bun run build` into automation.
5. **No secrets committed.** No keys, `*.pem`, or license files. `/shared/license/` and
   `/keys/` are gitignored; touching them triggers the License Regen workflow.
6. **PR constitution.** Every PR states Golden Rule check, dashboard impact, license
   impact, testing evidence (commands + results), and the pre-merge checklist:
   - no new dep, or Golden-Rule-justified
   - no `bun run build`
   - no secrets
   - gitignored keys/reports
   - clean `db:push`
7. **Separate approval gates.** Commit, push, and deploy are separate. Permission for one
   is never permission for the others. Merge is an owner decision.

---

## Open Items

| pri | item | note |
|---|---|---|
| P1 | **Owner reviews the `searm-integration` PR** and decides merge. | Merge is an owner decision (Preservation Law). The branch is a fresh re-creation; see the executive report's honest disclosure. |
| P1 | **Verify `golden-rule-checker.js` still passes** on `main` and on `searm-integration`. | CI guard must be re-confirmed after the branch push. |
| P1 | **Verify `scripts/enforce-boundaries.sh` still passes** (exit 0). | Boundary guard must be re-confirmed after the branch push. |
| P2 | **Pick a deploy target for the WhatsApp bridge.** | Designed for Replit; not yet deployed. |
| P2 | **Rotate the expired `GITHUB_ORG_TOKEN`** (HTTP 401). | See `EXECUTIVE_REPORT.md`; rotation is P0 there. |

---

## Who To Ask

- **Architect / owner:** `@divhanimajokweni` (the human architect).
- Merge of `searm-integration`, deploy of the WhatsApp bridge, and any dependency adoption
  are owner decisions.
- When ownership or destination is unclear: stop and ask. Do not guess.

---

## Read First

1. `.github/PULL_REQUEST_TEMPLATE.md` — the PR constitution.
2. `searm-integration/README.md` (on the new branch) — the doctrine layer's own README.
3. `searm-estate/org/UNIFIED_CORE_PUNCHLINE_CONSTITUTION.md` (Estate I) — the unified
   spine that governs all three estates.

---

*Never adopt a dependency for what a few lines can build. Keep the cores separable.
Enforce the boundary. Hand them the receipt and the script.*
