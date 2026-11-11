---
name: vvu-ledger-bridge
description: Connects the spatial twin front end to the Tier 2 ledger and telemetry projection, replacing the localStorage ledger and the unconfigured telemetryStream. Use when wiring wormLedger.ts, telemetryStream.ts, or any read or write to ledger storage.
---

# VVU Ledger Bridge

## Contract
- Sources write frames to `ws://127.0.0.1:4842/ingest`.
- Renderer reads projections from `ws://127.0.0.1:4840/telemetry` through `TwinSocket.ts`.
- Verification uses `http://127.0.0.1:4841/api/v1/` (`POST /ledger/verify`, `GET /ledger/events/{id}`, `GET /health`).
- Ledger events conform to `schemas/ledger.event.v1.json`.

## Procedure
1. Start the Tier 2 server with the example config. Confirm `/health`.
2. Replace `telemetryStream.ts` with `TwinSocket` pointed at `:4840`. Remove any path that sends to `:4840` from a source.
3. Replace `wormLedger.ts` writes with calls to the Tier 2 API or with a source frame. Keep `localStorage` only as a cache, labelled `NON_AUTHORITATIVE` in code and UI.
4. On load, verify the stored head against `/ledger/verify`. If verification fails, show `BLOCKED` and do not render cached state as proven.
5. Run the end-to-end sequence: BLOCKED_MISSING_INPUT, then PROVEN from sim frames with `--demo`, then DISCONNECTED when the source is killed. Record each transition.
6. Confirm the spatial twin's Prisma schema is either wired as a read mirror or removed. Do not leave it half-connected.

## Required traits
- Experience with WebSocket lifecycle, reconnection, and backpressure.
- Understanding of append-only ledgers and hash chains at the level of "what a verifier checks".

## Access
- Tier 2 server running locally. Python 3 with `websockets`. Node 22.6 or later.

## Evidence to produce
- Transcript of the three transitions with timestamps.
- Verify response JSON for at least one event.
- `/health` output.

## Out of bounds
- Exposing the server beyond 127.0.0.1 without a TLS terminator and mTLS (Tier 2 known limit 3).
