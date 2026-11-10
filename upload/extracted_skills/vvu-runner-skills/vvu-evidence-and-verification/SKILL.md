---
name: vvu-evidence-and-verification
description: Defines how every result in the VVU project is evidenced: commands run, outputs quoted, hashes recorded, and expected output kept separate from observed output. Use at the end of every phase and before reporting any result as verified.
---

# VVU Evidence and Verification

## Rules
1. A result is "verified" only if the command was run in the container and its output is quoted in the note.
2. Expected-output blocks are labelled `EXPECTED`. Observed output is labelled `OBSERVED`. Never present an expected block as observed.
3. Each changed file is recorded with its SHA-256 before and after.
4. Each claim in the UI that shows a number must trace to a computed field or be labelled `SIMULATED` or `DEMO`.
5. Failing tests are reported as failing, with the error text. Environment gaps (missing modules) are reported as gaps, not as passes.

## Evidence note template
```
Phase:
Goal:
Commands run (exact):
Observed output (quoted, truncated only with ellipsis):
Tests: passed / failed / errored (counts, names of failures)
Files changed (path, sha256 before, sha256 after):
Open gaps (with gap IDs from MANIFEST.md):
Claims NOT made:
```

## Required traits
- Precision in reporting. Comfort saying "not verified".
- Reproducibility habits: pinned versions, recorded environment.

## Access
- Shell in the project container.

## Evidence to produce
- One note per phase, stored with the work.

## Out of bounds
- Summarising a failed run as a pass. Writing expected output into a results section.
