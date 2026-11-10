---
name: vvu-source-adapter
description: Builds source adapters that emit telemetry.frame.v1 frames into the ingest endpoint, including the Project Aria egocentric pose adapter. Use when adding a new sensor or dataset source, or when converting Aria trajectory data.
---

# VVU Source Adapter

## Rules
- A source sends raw observations plus its own timing and quality hints. It never sends a state. Any `status` or `PROVEN` field from a source is discarded by L1 and is a defect in the adapter.
- Every frame carries `source_id`, a monotonically increasing `sequence` per source, `timestamp` with clock source, and `signal_class` (for freshness budgets).
- Simulated or recorded data is tagged `SIMULATED`. It cannot reach PROVEN unless the server runs with `--demo` and the config permits it.
- Aria-specific: map pose (x, y, z, quaternion), tracking confidence, and device timestamp. Drop frames below the confidence floor and record the drop count. Do not interpolate.

## Procedure
1. Write the mapping from source fields to `telemetry.frame.v1` in a table, with units. Validate against the schema in CI.
2. Implement the adapter to emit with a sequence counter and clock-source label.
3. Test: out-of-order sequence, duplicate frame, gap, clock jump, and low-confidence frames. Expected quality classes come from L1 (`VALID`, `DEGRADED`, `STALE`, `CLOCK_UNTRUSTED`, `DUPLICATE`, `OUT_OF_ORDER`, `INVALID`).
4. Run against recorded or synthetic Aria-shaped data first. Only then attempt live Aria input.
5. Record data provenance: device, capture date, consent reference, and storage location.

## Required traits
- Sensor and clock literacy (monotonic vs wall clock, skew, drift).
- Data protection awareness. Egocentric video and location-like data are personal information.

## Access
- Aria device or an approved dataset. Without access, build and test on recorded samples only and label them as such.

## Evidence to produce
- Schema validation output.
- Test output for each edge case.
- Provenance record for every dataset used.

## Out of bounds
- Storing raw video or identifiable bystander data in the ledger. The ledger holds pose frames only, and only after a documented data protection assessment (see vvu-regulatory-gate).
