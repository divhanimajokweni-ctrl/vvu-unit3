---
name: vvu-state-authority
description: Enforces that only the L3 reducer assigns twin state (PROVEN, INCONCLUSIVE, STALE, DISCONNECTED, BLOCKED_MISSING_INPUT). Use whenever code sets a status, renders a state, or accepts a frame that claims a state.
---

# VVU State Authority

## Principle
L1 may observe, L2 may attest, L3 may decide, the renderer may only represent. Any code outside L3 that writes `PROVEN` or any other state is a defect.

## Procedure
1. Search the repo for literal state assignments: `status: 'PROVEN'`, `setStatus('PROVEN')`, `verification_state: 'PROVEN'`, `verificationState`.
2. For each hit, determine whether it is inside L3 (`vvu_tier2/l3.py`, `client/twinState.ts`). Hits outside are defects.
3. Replace each defect with a read of the reducer's output, or with a state the UI derives from transport status (`DISCONNECTED` on close).
4. Confirm the precedence `BLOCKED_MISSING_INPUT > DISCONNECTED > STALE > INCONCLUSIVE > PROVEN` is unchanged.
5. Confirm the client rejects frames that claim PROVEN without verified evidence.

## Required traits
- Distributed-state reasoning: can explain why a client-side flag is a second source of truth.
- Fail-closed instinct: defaults to the blocked state when unsure.

## Evidence to produce
- Grep output before and after, with counts.
- Test run for `client/twinState.test.ts` and the L3 precedence tests.

## Out of bounds
- Changing the precedence order or freshness budgets without a written decision from the spec owner.
