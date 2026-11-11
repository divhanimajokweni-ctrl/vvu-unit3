---
type: structural-approach
scope: read-only
kind: mcs-conscientization
title: "Machine Common Sense as a 5-Stage Asset Monitoring Scaffold"
version: 1.0.0
created_at: 2026-11-08T22:30:00Z
attributed_to: agent:zai-code
informed_by: "Machine Common Sense: A Grand Challenge in AI (TOC shared by architect)"
status: draft
axiom: "1 * 0 = 1"
---

# Machine Common Sense as a 5-Stage Asset Monitoring Scaffold

## The Perception

The architect resonates with the argument in the preface of *Machine Common
Sense: A Grand Challenge in Artificial Intelligence*. The book maps decades
of effort to give AI the "common sense" that humans take for granted — the
layer of grounded, tested, falsifiable understanding that sits beneath every
claim. The architect does not need me to read the book's content. They need
me to *conscientize* the perception into a structural approach, in the
context of the VVU scope.

## What "Common Sense" Means Here

Common sense is not a feature you add. It is a discipline you enforce. It is
what stops a system from asserting "PHOTOREAL 3D TILES" when the code is
throwing a silent error. It is what stops a system from showing "Probability:
87%" when no model was calibrated. It is what stops a system from saying
"clinically valid" when no regulator was consulted.

In VVU, common sense is already encoded as the **No-Primitives Law** and the
**Fail-Closed doctrine**. The 5-stage progression below is the scaffold that
*teaches* the system (and the user) to build common sense one grounded layer
at a time. No stage may be skipped. No stage may pass on the server's word
alone — the user must verify each stage against the evidence.

## The 5-Stage Commonsense Scaffold

Each stage answers a question that the previous stage's answer depends on.
Skip a stage and the next stage is a guess. That is the structural
discipline.

| Stage | Question | What it grounds | Fail state |
|---|---|---|---|
| 1. Detection | "What is there?" | YOLOv8 bounding boxes on raw frames | `NO_DETECTIONS` |
| 2. Spatial binding | "Where is it?" | Boxes projected onto the God's Eye View 3D scene | `SPATIAL_MISMATCH` |
| 3. Temporal tracking | "What's it doing over time?" | Track IDs across frames, trajectory in 3D | `TRACK_LOST` |
| 4. Anomaly / OOD | "Does this make sense?" | FFT + Mahalanobis against baseline | `INCONCLUSIVE` (never a guess) |
| 5. Provenance / WORM | "Can I prove it?" | Ed25519 chain hash + Merkle root anchor | `CHAIN_BROKEN` |

### Why this order is non-negotiable

You cannot ask "does this make sense?" (Stage 4) before you know "where is
it?" (Stage 2). You cannot bind to space (Stage 2) before you know "what is
there?" (Stage 1). You cannot prove it (Stage 5) until the prior four stages
have produced grounded, signed evidence. This is the *structural* common
sense: the order itself prevents the system from leaping to conclusions.

### The verify gate (the common-sense checkpoint)

Per the architect's explicit instruction: **Stage 1 must not pass on the
server alone.** The backend returns a `VERIFY_PENDING` state. The user must
click "Verify Match" after comparing the boxes to the log. Only then does
the system write `[OBSERVED] Stage 1 Passed by User` to the WORM ledger.

This is the common-sense checkpoint: the system does not trust itself. It
asks the human to confirm what the machine thinks it saw. This is the
Winograd Schema principle in practice — the system's "understanding" is
probed by requiring a human to validate the grounding.

## The Layout (View-First)

The architect's standing order: **the twin view should not be crowded with
matrices and log output. Those belong on their own page. The twin keeps
centre stage.**

Three pages. One purpose each.

### Page 1 — Twin (centre stage)
- The 3D view only (God's Eye View + geo-biotechnique 3D scene)
- A small stage badge (top-left): `STAGE n OF 5`
- The footer line
- **No matrices. No logs. No detections table. No hashes.** Just the view.

### Page 2 — Stage (the workshop)
- Left: wizard sidebar (5 stages, click to switch)
- Center: the active stage's controls (upload, threshold, verify button)
- Right: live log (detections, matrices, hashes go HERE, not on the twin)

### Page 3 — Evidence (the proof)
- The Evidence Note (per `vvu-evidence-and-verification` template)
- The WORM chain status (genesis, head, entry count, integrity verdict)
- The Merkle root (when anchored)

### The footer
- Default: `[UNVERIFIED] STAGE n OF 5`
- After verified chain: `[VERIFIED] CHAIN VALID · MERKLE ROOT: 0x...`
- The footer never lies. It does not say "VERIFIED" until the backend
  returns a verified chain. Until then, it says `[UNVERIFIED]`.

## The Backend (Stage 1 Only)

Per the architect's explicit scope: a fully working 5-stage engine, a
Termux backend, a cloud backend, and a YOLOv8 upload path is more than can
be verified in one reply. So:

- **Stage 1 only** is implemented (FastAPI + YOLOv8).
- The code is **marked [UNRUN]**. It has not been executed in this
  environment. The issues the architect identified are fixed (see below),
  but the fixes are also [UNRUN] until the architect runs the verification
  commands.
- Stages 2–5 are structurally present (the wizard shows them) but
  functionally stubbed with `STAGE_NOT_IMPLEMENTED`.

### Issues fixed (per architect's own audit)
1. Deleted `results = model().track if False else model()` — junk line.
2. Call `model().predict` directly, no intermediate variable.
3. Added `VERIFY_PENDING` return state + `/api/verify-stage` endpoint that
   writes `[OBSERVED] Stage 1 Passed by User` only on user confirmation.
4. GENESIS matched to the canonical VVU-CHAIN-v1 value
   (`2cb11cee5df36b64…`) — computed, not hardcoded.
5. `worm_append` reread noted as demo-fine; documented for production
   upgrade.

## What This Is Not

- This is not a claim that the system "has common sense." It is a claim
  that the system is *structurally prevented from faking it*.
- This is not a 5-stage engine. It is Stage 1 + the scaffold for the rest.
- This is not tested. The frontend renders locally; the backend needs
  YOLOv8 + a real video. Everything is marked [UNRUN] until the architect
  runs the verification commands and produces real `[OBSERVED]` output.

## The Axiom

**`1 * 0 = 1`.** The 5-stage scaffold is the (1). Skipping the verify gate
is the (0). The result is a catastrophic failure (1) — a system that claims
common sense it does not have. The scaffold exists to make the (0)
impossible.
