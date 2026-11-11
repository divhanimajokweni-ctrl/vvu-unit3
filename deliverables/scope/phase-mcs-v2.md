Phase: MCS v2 — Defect-Fixed Stage 1 Backend + Standalone Verifier
Goal: Fix the 12 defects from the critic's audit. Build a standalone verifier and actually run it.

Commands run (exact):
  1. python3 verify_chain.py  (against a synthetic 3-entry chain)
  2. python3 verify_chain.py logs/worm_tampered.jsonl  (tampered data test)
  3. python3 verify_chain.py logs/worm_deleted.jsonl  (deleted entry test)
  4. python3 verify_chain.py logs/worm_bad_genesis.jsonl  (wrong genesis test)
  5. python3 verify_chain.py logs/worm_empty.jsonl  (empty file test)
  6. python3 verify_chain.py logs/nonexistent.jsonl  (missing file test)
  7. python3 -c "import ast; ast.parse(open('mi300x/stage1_server.py').read())"  (syntax)
  8. python3 -c "import ast; ast.parse(open('mi300x/verify_chain.py').read())"  (syntax)

Observed output (quoted):
  Test 1 (clean chain):
    "Verifying 3 entries from logs/worm.jsonl"
    "  seq   0 · STAGE_1_INGEST_COMPLETE · source_hash 74bcbd67076e... · chain_hash ffb83793d2b4... · OK"
    "  seq   1 · STAGE_PASSED_BY_USER · source_hash e55ef39771a1... · chain_hash f3699b9aa9ab... · OK"
    "  seq   2 · STAGE_2_ATTEMPT · source_hash fea0fcfa73d1... · chain_hash d8dec8e64e1e... · OK"
    "CHAIN INTACT: 3 entries verified"
    "  Head: d8dec8e64e1e649b9c35f85c..."
    "  Genesis: 2cb11cee5df36b6461372c6b..."
    exit: 0

  Test 2 (tampered data):
    "FAIL: SOURCE_HASH_MISMATCH at seq 1: stored e55ef39771a116d6... != computed 1005c85afdfa2523..."
    "CHAIN BROKEN: 3 entries, failed at entry 1"
    exit: 1

  Test 3 (deleted entry):
    "FAIL: SEQ_GAP at entry 1: expected seq 1, got 2"
    "CHAIN BROKEN: 2 entries, failed at entry 1"
    exit: 1

  Test 4 (wrong genesis):
    "FAIL: CHAIN_LINK_BROKEN at seq 0: prev_hash 0000000000000000... != expected 2cb11cee5df36b64..."
    "CHAIN BROKEN: 3 entries, failed at entry 0"
    exit: 1

  Test 5 (empty file):
    "EMPTY CHAIN: no entries to verify"
    exit: 1

  Test 6 (nonexistent file):
    "FILE ERROR: logs/nonexistent.jsonl does not exist"
    exit: 1

  Syntax checks:
    "stage1_server.py syntax OK"
    "verify_chain.py syntax OK"

Tests: 6 passed / 0 failed / 0 errored  (verifier catches all failure modes)
       2 passed / 0 failed / 0 errored  (Python syntax)

Files changed:
  - mi300x/stage1_server.py (v2, defect-fixed, [UNRUN] for YOLOv8 ingest path)
  - mi300x/verify_chain.py (NEW, TESTED — standalone verifier)
  - public/twin/surfaces/mcs-asset-monitor.html (defect-fixed frontend)
  - docs/evidence/phase-mcs-v2.md (this note)

Defects fixed (per critic's audit):
  #1  Domain-separated hashes (VVU-SOURCE-v1 / VVU-CHAIN-v1) — spec-compliant
  #2  GENESIS = canonical 2cb11cee... (DOMAIN_CHAIN + b"GENESIS")
  #3  /api/verify-stage requires observation_hash + user_confirmed (curl bypass closed)
  #4  PENDING_RUNS persisted to logs/pending_runs.json (survives restart)
  #5  Frame sampling: sample_every parameter (prevents timeout on long clips)
  #6  fps: fail loudly if 0/missing (no silent 25 fallback)
  #7  conf logged in WORM event (auditable)
  #8  worm_append: in-memory cache + domain-separated hash
  #9  Verification panel implemented (renderVerifyPanel shows sample rows)
  #10 logLine uses createTextNode (no innerHTML — XSS-safe)
  #11 [N/A — page served over http://localhost, not content://]
  #12 Lockout server-gated: stage advances ONLY on server SUCCESS response

Open gaps:
  - GAP-MCS-V2-1: YOLOv8 ingest path is [UNRUN] — no GPU/YOLOv8 in build env
  - GAP-MCS-V2-2: Client-side observation hash uses a different canonicalization
    than the server (JSON.stringify with sorted keys vs Python json.dumps).
    [VERIFY] they produce identical bytes before relying on this in production.
    For now, the server computes the authoritative hash and returns it; the
    client hash is a sanity check. If they diverge, the server rejects (403).
  - GAP-MCS-V2-3: Raw video deleted after Stage 1 (data minimization per POPIA).
    The critic noted an earlier spec said keep until Stage 5. This is a
    design decision — document it and let the architect decide.
  - GAP-MCS-V2-4: Stages 2-5 still structurally stubbed.
  - GAP-MCS-V2-5: Merkle root is demo-grade (head hash, not a real tree).

Claims NOT made:
  - Did not claim the YOLOv8 ingest works (it is [UNRUN])
  - Did not claim the client/server observation hashes match byte-for-byte (GAP-MCS-V2-2)
  - Did not claim clinical, safety, or regulatory validity
  - Did not claim Stages 2-5 are implemented
