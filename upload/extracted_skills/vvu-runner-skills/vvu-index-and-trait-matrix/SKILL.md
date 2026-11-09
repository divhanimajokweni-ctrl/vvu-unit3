---
name: vvu-index-and-trait-matrix
description: Entry point for VVU / Bioteknik runner skills. Maps each scope gap (G1-G17 in MANIFEST.md) to the skill that owns it, and lists the traits and access each runner must hold before taking that work. Read first on any VVU twin task.
---

# VVU Runner Skills: Index and Trait Matrix

Skills are instructions, not capabilities. A skill tells a runner what to do and what evidence to produce. It cannot grant a trait (statistical competence, regulatory judgement, clinical authority) or access (Aria data, a headset, a CAD toolchain). Before taking a skill, confirm the runner holds the listed traits and access. If not, escalate to the named human owner.

## Skill map

| Skill | Owns gaps | Core outcome |
|---|---|---|
| vvu-state-authority | G7 | Only L3 assigns state; client never sets PROVEN |
| vvu-fft-integrity | G1, G3, G4, G11 | Computed FFT, correct frequency math, no fabricated values |
| vvu-ledger-bridge | G5, G6, G15 | Spatial twin reads and writes the Tier 2 ledger |
| vvu-source-adapter | G8, G9 | Raw frames enter via ingest; Aria adapter is contract-correct |
| vvu-webxr-session | G10 | XR session renders projected state, fails closed |
| vvu-graft-geometry | G12, G13 | Mesh produced by a real toolchain; tolerance measured from the file |
| vvu-evidence-and-verification | Process 5.2-5.3 | Every claim backed by a run, output, and hash |
| vvu-academic-validation | Research claims | Pre-registered, held-out, reproducible evaluation |
| vvu-regulatory-gate | G14 (scope), G16 | Medical device gate; runner prepares, qualified humans decide |

## Trait matrix

Levels: **Required** (cannot run the skill without it), **Recommended**, **Access** (external resource).

| Trait / access | state-authority | fft-integrity | ledger-bridge | source-adapter | webxr-session | graft-geometry | evidence | academic | regulatory-gate |
|---|---|---|---|---|---|---|---|---|---|
| Python and TypeScript fluency | Required | Required | Required | Required | Required | Recommended | Recommended | Required | Recommended |
| Signal processing (DFT, windowing, sampling) | Recommended | Required | - | Recommended | - | - | - | Required | Recommended |
| Statistics (CIs, ROC, multiple comparisons) | - | Recommended | - | - | - | - | - | Required | Recommended |
| Distributed-state and fail-closed design | Required | - | Required | Recommended | Recommended | - | - | - | - |
| CAD / mesh tooling (CadQuery, OpenCascade, Blender) | - | - | - | - | - | Required | - | - | - |
| Three.js / WebXR APIs | - | - | Recommended | - | Required | Recommended | - | - | - |
| Regulatory QMS literacy (ISO 13485, IEC 62304, ISO 14971) | Recommended | Recommended | Recommended | Recommended | Recommended | Required | Recommended | Recommended | Required |
| Ethics and data protection (POPIA, research ethics) | - | - | - | Required | - | - | - | Required | Required |
| Adversarial skepticism (refusing to report unverified results) | Required | Required | Required | Required | Required | Required | Required | Required | Required |
| Access: Tier 2 server and ledger | Required | - | Required | Required | Recommended | - | Required | Required | - |
| Access: Aria data or device | - | - | - | Required | - | - | - | Required | - |
| Access: XR headset or emulator | - | - | - | - | Required | - | - | - | - |
| Access: CAD toolchain | - | - | - | - | - | Required | - | - | - |
| Access: named human reviewer (QA/RA) | - | - | - | - | - | Required | - | Recommended | Required |

## Global rules for every runner

1. Never report a number that was not computed in the container or observed in a tool output.
2. Never write a literal measurement into a production path. Demo data is tagged `SIMULATED` or `DEMO`.
3. If a trait or access in the matrix is missing, stop and name the gap. Do not approximate.
4. Medical or clinical claims are out of bounds for every runner. Route them to vvu-regulatory-gate.
