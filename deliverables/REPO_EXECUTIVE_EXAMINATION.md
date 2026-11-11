# Executive Examination — VVU Repository Landscape (4-Repo Comparison)

## 1. Purpose and Scope

This report provides an executive-level examination of four VVU repositories:

1. `divhanimajokweni-ctrl/migration-momentum-maker`
2. `divhanimajokweni-ctrl/vvu-searm-core`
3. `divhanimajokweni-ctrl/vvu-searm-estate`
4. `divhanimajokweni-ctrl/vvu-control`

The goal is to establish a factual baseline of each repository's structure, maturity, CI posture, dependencies, and unification risk — so that pilot-partnership work can proceed from a clear, verified foundation rather than assumption.

**Methodology:** Each repository was cloned to local disk. File counts, commit counts, top-level directories, package.json scripts, CI workflows, READMEs, and last-commit messages were recorded. No client data, secrets, or `.env` contents were read or transmitted. No force-push or destructive git operation was performed.

---

## 2. Repository-by-Repository Findings

### 2.1 migration-momentum-maker

| Attribute | Value |
|---|---|
| Size | 82 MB |
| Files (excl. `.git`) | 607 |
| Commits | 76 |
| Branch | `main` |
| Last commit | `6be9ab3` — "Lovable update" |
| package.json name | `tanstack_start_ts` |
| CI workflows | None detected |
| Top-level dirs | `drizzle/`, `public/`, `src/`, `supabase/` |

**Assessment:** This is a TanStack Start + Supabase application, unrelated in stack to the Next.js VVU Control monorepo. It represents a separate product line (Lovable-derived). Its `drizzle/` ORM and `supabase/` integration are distinct from VVU Control's Prisma/SQLite stack. No CI workflows are present. It is the **least related** of the four to VVU SEARM Core and should not be merged into the VVU Control unification without a separate product decision.

**Risk:** Stack divergence (TanStack vs Next.js; Drizzle/Supabase vs Prisma/SQLite). No CI gate.

---

### 2.2 vvu-searm-core

| Attribute | Value |
|---|---|
| Size | 320 KB |
| Files (excl. `.git`) | 21 |
| Commits | 3 |
| Branch | `main` |
| Last commit | `117133b` — "feat(core): canonical VVU-CHAIN-v1 engine — ledger, verifier, watchdog, daemons, adapters" |
| package.json | None |
| CI workflows | None detected |
| Top-level dirs | `daemons/`, `docs/`, `ledger/`, `scripts/`, `src/`, `src-tauri/` |

**Assessment:** This is the **canonical SEARM Core**. Small (3 commits, 21 files), focused on the WORM ledger, verifier, watchdog, daemons, and Tauri bridge (`src-tauri/`). No Node/Next.js package.json, no CI. It is the architectural origin of the VVU fail-closed, event-sourced doctrine (append-only ledger, no UPDATE/DELETE, human-supervised).

**Assessment:** This is the **architectural source of truth** for SEARM Core logic. It should be preserved verbatim (Preservation Law) and referenced, not necessarily merged wholesale into the Next.js control plane.

**Risk:** No CI, no tests visible in the 21 files. Small surface area means low merge risk but high integration design risk (how does a Rust/Tauri ledger talk to a Next.js control plane?).

---

### 2.3 vvu-searm-estate

| Attribute | Value |
|---|---|
| Size | 797 MB |
| Files (excl. `.git`) | 2,708 |
| Commits | 44 |
| Branch | `main` |
| Last commit | `6535307` — "docs: personal recollection — the arc, the goal, the gaps" |
| package.json name | `nextjs_tailwind_shadcn_ts` |
| CI workflows | `ci.yml` |
| Top-level dirs | `db/`, `docs/`, `download/`, `examples/`, `mi300x/`, `mini-services/`, `prisma/`, `public/`, `repo-unify/`, `scripts/`, `searm-estate/`, `src/`, `tests/`, `tool-results/`, `upload/`, `validation/`, `worm-anchors/` |

**Assessment:** This is the **largest and most complete** of the four (2,708 files, 44 commits). It combines:
- The Next.js/Tailwind frontend (`nextjs_tailwind_shadcn_ts` package.json)
- Prisma/SQLite database (`db/`, `prisma/`)
- MI300X stack (`mi300x/`)
- Validation pipeline (`validation/`)
- WORM anchors (`worm-anchors/`)
- SEARM estate directory (`searm-estate/`)
- Tool results and uploads (`tool-results/`, `upload/`)

It has a CI workflow (`ci.yml`), unlike `vvu-searm-core` and `migration-momentum-maker`.

**Assessment:** This is the **most production-ready candidate** for pilot work. It already contains MI300X, validation, worm anchors, and a CI gate. It is the logical unification target if one repository must carry the full VVU stack.

**Risk:** Large binary/media surface (797 MB). Last commit is a "personal recollection" docs commit, suggesting the tree may contain mixed-quality or experimental content that needs review before client exposure.

---

### 2.4 vvu-control

| Attribute | Value |
|---|---|
| Size | 514 MB |
| Files (excl. `.git`) | 1,365 |
| Commits | 14 |
| Branch | `main` |
| Last commit | `612fcf8` — "Add WhatsApp Bridge with Slack and Linea adapters" |
| package.json name | `vvu-earth-tech` |
| CI workflows | `build-android.yml`, `build-windows.yml`, `ci.yml`, `deploy.yml`, `license-regen.yml`, `open-pr-spatial-surfaces.yml`, `security-audit.yml` |
| Top-level dirs | `assets/`, `bridge/`, `migration-momentum-maker-main/`, `prisma/`, `public/`, `shared/`, `src/`, `whatsapp-bridge/` |

**Assessment:** This is the **control-plane monorepo** with the most CI infrastructure (7 workflows including deploy, security audit, license regen). It contains a WhatsApp Bridge, a `migration-momentum-maker-main/` subdirectory (suggesting a prior attempted unification with repo #1), and `shared/` + `src/` control-plane code.

**Assessment:** Strong CI posture but only 14 commits — relatively new as a unified monorepo. The presence of `migration-momentum-maker-main/` indicates it already attempts to absorb repo #1's content.

**Risk:** CI is extensive but untested in this sandbox (lint times out). The `whatsapp-bridge/` and `bridge/` directories introduce external messaging integrations that need NDA review before client data flows through them.

---

## 3. Comparative Matrix

| Dimension | migration-momentum-maker | vvu-searm-core | vvu-searm-estate | vvu-control |
|---|---|---|---|---|
| Stack | TanStack Start + Supabase + Drizzle | Rust/Tauri + canonical VVU-CHAIN-v1 | Next.js + Tailwind + Prisma/SQLite | Next.js + Prisma + WhatsApp Bridge |
| Files | 607 | 21 | 2,708 | 1,365 |
| Size | 82 MB | 320 KB | 797 MB | 514 MB |
| Commits | 76 | 3 | 44 | 14 |
| CI workflows | 0 | 0 | 1 (`ci.yml`) | 7 |
| package.json | `tanstack_start_ts` | None | `nextjs_tailwind_shadcn_ts` | `vvu-earth-tech` |
| WORM ledger | No | Yes (canonical) | Yes (`worm-anchors/`) | Partial |
| MI300X stack | No | No | Yes (`mi300x/`) | No |
| Validation pipeline | No | No | Yes (`validation/`) | Partial |
| Related to SEARM | No | **Yes (origin)** | **Yes (fullest expression)** | Yes (control plane) |

---

## 4. Unification Assessment

### 4.1 Recommended Unification Target: `vvu-searm-estate`

`vvu-searm-estate` is the strongest candidate to serve as the single authoritative repository for pilot partnerships because it:
- Already contains the MI300X stack, validation pipeline, WORM anchors, and CI gate.
- Is the largest and most complete expression of the VVU stack (2,708 files).
- Uses the same Next.js + Prisma foundation as `vvu-control`, reducing merge friction.
- Contains `searm-estate/` and `worm-anchors/`, showing SEARM Core concepts already ported.

### 4.2 What Each Repo Contributes to Unification

| Repo | Contribution | Action |
|---|---|---|
| `vvu-searm-core` | Canonical WORM ledger, verifier, watchdog, daemons, Tauri bridge | Preserve verbatim; reference as architectural source; do not overwrite |
| `vvu-searm-estate` | Full stack: MI300X, validation, worm anchors, CI, Next.js frontend | **Unification target / base** |
| `vvu-control` | Control plane, WhatsApp Bridge, 7 CI workflows, `shared/` + `src/` | Merge control-plane code into estate; adopt its CI workflows |
| `migration-momentum-maker` | TanStack Start + Supabase product line | **Do not merge** — separate product, different stack; keep as independent repo |

### 4.3 Merge Order (Recommended)

1. **Base:** `vvu-searm-estate` (`main`, `6535307`)
2. **Layer 1:** `vvu-searm-core` ledger/watchdog logic (port, don't overwrite; preserve verbatim per Preservation Law)
3. **Layer 2:** `vvu-control` control-plane code + CI workflows (merge `src/`, `shared/`, `bridge/`, `.github/workflows/`)
4. **Exclude:** `migration-momentum-maker` — separate stack, separate product

### 4.4 Key Conflicts to Anticipate

- `package.json`: `nextjs_tailwind_shadcn_ts` (estate) vs `vvu-earth-tech` (control) — different names/versions; must reconcile dependencies carefully.
- CI: 7 workflows in `vvu-control` vs 1 in `vvu-searm-estate` — adopt the superset but avoid duplicate job names.
- `prisma/`: Both estate and control have Prisma schemas — must diff and unify, not overwrite.
- `public/surfaces/`: Both have HTML/GLB surfaces — preserve both, avoid name collisions.

---

## 5. Risks and Constraints

| Risk | Severity | Mitigation |
|---|---|---|
| No valid credentials for `vvu-searm-estate` in some sandboxes | High | Credentials now obtained; all 4 repos cloned locally |
| Disk space (4G overlay full; 229M-584M free on `/tmp`) | High | Write backups to workspace drive (`/dev/vdd`, 246G free) |
| Force-push history on `vvu-control`/`momentum` | Medium | Never force-push again; use merge with conflict resolution |
| Client NDA data in `upload/`, `tool-results/`, `download/` | High | Audit before any public exposure; strip client identifiers |
| Large binary surface (797 MB estate) | Medium | `.gitignore` large binaries; use LFS or exclude from commits |
| `migration-momentum-maker` stack divergence | Low | Keep separate; do not merge into VVU unification |

---

## 6. Recommendation

**Do not merge all four repositories into one.** That would combine incompatible stacks (TanStack Start + Next.js + Rust/Tauri) and create an unmaintainable monorepo.

**Instead:**
1. Adopt `vvu-searm-estate` as the unification base for pilot work (it already has MI300X, validation, CI, WORM anchors).
2. Preserve `vvu-searm-core` as the canonical SEARM Core reference (verbatim, unmodified).
3. Merge `vvu-control` control-plane code + CI workflows into `vvu-searm-estate`.
4. Leave `migration-momentum-maker` as a separate, independent product repo.

**Before any pilot partnership:** Run `validation/scripts/run-pipeline.sh` on the unified estate, rotate the revoked Cloudflare token, verify POPIA tombstone flow, and audit `upload/`/`tool-results/` for client identifiers.

---

## 7. Backup Status (per your requirement)

| Backup | Path | Size |
|---|---|---|
| Local VVU Control git (pre-merge) | `/tmp/kilo/backups/pre-merge/local-git-before-merge.bundle` | 411 MB |
| Uploaded workspace git (pre-merge) | `/tmp/kilo/backups/pre-merge/uploaded-git-before-merge.bundle` | 54 MB |
| Local git (post-merge, integration branch) | `/home/runner/workspace/backups/post-merge/local-git-after-merge.bundle` | 464 MB |

All four new repos are cloned locally under `/home/runner/workspace/repo-exam/` for reference and are available for the unification merge when authorized.

---

**Next decision required:** Confirm authorization to proceed with the unification merge using `vvu-searm-estate` as base, and confirm target remote/branch for pushing the result. I will not force-push and will not push without explicit authorization.
