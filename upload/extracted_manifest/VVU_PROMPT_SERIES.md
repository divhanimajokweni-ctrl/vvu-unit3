# VVU PROMPT SERIES · run in order, or pick by phase
Attach VVU_BIBLE.md to every prompt in this series. Replace {{placeholders}}.
Every prompt ends with the same rule: if you cannot verify something, say so and tag it [VERIFY]. Do not invent data.

## PHASE 0 · Orient
**P0.1 Load and restate**
> Read VVU_BIBLE.md. In at most 12 bullets, restate the non-negotiables and the open decisions in §8. List any part of the bible you think is wrong or unsupported by the code or materials, and why.

**P0.2 Inventory the estate**
> Here is the file list for {{zip or folder}}. For each file, state: what it is, whether it is runnable, whether it has source or is minified, and which bible rules it touches. Flag anything that looks like fabricated data.

## PHASE 1 · Audit claims (before anything goes external)
**P1.1 Claim ledger**
> Read {{pitch document}}. Extract every factual claim (numbers, names, dates, certifications, deployments, performance). For each, output one row: claim | location | tag (MEASURED / PUBLIC:source / DEMO / VERIFY / CONTRADICTED) | what evidence in the materials supports it. Do not mark anything MEASURED unless the materials contain the measurement.

**P1.2 Contradiction hunt**
> Compare {{pitch}} against VVU_BIBLE.md §2 and §6. List every place the pitch breaks a non-negotiable (e.g. demo values shown as real, untagged numbers, deployment language without a signed contract). Propose the smallest wording change that fixes each one.

**P1.3 Chain spec reconciliation**
> Find every receipt/hash implementation in {{folder}}. For each, record: file, hash inputs, domain separation, encoding, signature, genesis. Then produce a migration table from each variant to the canonical spec in VVU_BIBLE.md §3 and state which existing receipts would break.

## PHASE 2 · Build
**P2.1 Fail-closed surface**
> Build a single-file HTML surface for {{asset}}. Requirements: sensor feed via {{transport}}; 15 s silence logs an ABSENT receipt and suppresses all derived values (grey, no numbers); SIM and LIVE are separate and labelled; all feed text is rendered with textContent, never innerHTML; no network calls except the feed. Show the first screen state with no feed.

**P2.2 Ingest with validation**
> Write the ingest function for {{feed}}. Reject: unknown zones, reserved zone names, non-numeric values, out-of-range values, malformed JSON, and invalid sensor IDs (sanitise, don't pass through). Each accepted reading becomes a receipt. Each rejection is reported to the UI and is NOT written to the chain. Include unit tests.

**P2.3 Verifier**
> Write verify-chain.js implementing VVU_BIBLE.md §3 exactly. It must run offline with no API key, read chain.json, and print either `CHAIN INTACT: n entries verified` or the first failing check (SOURCE_HASH_MISMATCH, SEQ_GAP, or chain break). Provide test vectors: one valid 3-row file, one tampered, one with a deleted row.

## PHASE 3 · Test
**P3.1 Failure matrix**
> For {{component}}, produce a test matrix with columns: scenario | input | expected receipt | expected UI state. Cover at minimum: tamper, deletion, 15 s silence, 60 s heartbeat, restore after absence, boot with no feed, malformed input, simulation running. Then run the tests and report results, including any you could not run and why.

**P3.2 Render check**
> Load {{file}} in a headless browser at desktop and mobile widths. Capture screenshots of each layer and each state. Report console errors, failed requests, and any layer whose visual implies data that the state doesn't support.

## PHASE 4 · Pitch and comms
**P4.1 Proof-first slide**
> Turn the verified facts in {{claim ledger}} into one slide that leads with a live proof, then the receipt that backs it. Every number must carry its tag from P1.1. Remove anything tagged VERIFY or CONTRADICTED. Give speaker notes that state what the proof does and does not show.

**P4.2 Red-team the pitch**
> You are a sceptical technical investor and a regulator. Read {{pitch}}. Produce the 10 hardest questions, the answer the materials support, and the answer the materials don't support. Mark the second group as gaps to close before the meeting.

**P4.3 Partner-name clearance**
> List every company, person, or product named in {{pitch}} or {{public site}}. For each: is it described as deployed, piloted, in discussion, or referenced? What written evidence is in the materials? Output a table with a recommended status wording for each.

**P4.4 Licence and attribution sweep**
> Scan {{folder}} for third-party assets and libraries (GLB, textures, fonts, icons, JS libraries). For each: licence, attribution required, where attribution appears. Flag anything missing.

## PHASE 5 · Maintain the bible
**P5.1 Memory update from a session**
> Given this session's diff {{diff}}, propose edits to VVU_BIBLE.md. Only propose changes that are durable (true next month) and verifiable from the diff. Output as a unified diff with a precondition hash of the current file, so it fails if the file has changed since.

**P5.2 Estate / narrative drift check**
> For {{new artifact}}, answer: does it change what is physically true, or only how it is shown? Quote the lines that make the physical claim. If it makes a physical claim, check each against VVU_BIBLE.md §2 and §6, then return PASS or FAIL with reasons.

**P5.3 Weekly sweep**
> Re-run P1.1 and P4.3 on everything changed this week. Output only what changed status, with the date, and list any VERIFY item that has gone stale.
