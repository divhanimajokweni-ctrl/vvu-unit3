#!/usr/bin/env python3
"""
VVU Standalone Chain Verifier
==============================
Reads logs/worm.jsonl, recomputes every hash, checks:
  - GENESIS matches canonical VVU-CHAIN-v1 (2cb11cee...)
  - seq is contiguous (0, 1, 2, ... — no gaps)
  - prev_hash links correctly
  - source_hash = SHA256(VVU-SOURCE-v1 + canonicalize(data))
  - chain_hash = SHA256(VVU-CHAIN-v1 + prev + source_hash + seq_u64_BE)

This is the "auditor's script." It runs offline, zero dependencies
beyond stdlib. An auditor takes worm.jsonl + this script, runs it,
and gets CHAIN INTACT or CHAIN_BROKEN with the exact failure.

Usage:
  python3 verify_chain.py [path/to/worm.jsonl]

If no path given, defaults to logs/worm.jsonl relative to this script.

Exit codes:
  0 = CHAIN INTACT
  1 = verification failure
  2 = file error
"""
import sys
import json
import hashlib
from pathlib import Path

DOMAIN_SOURCE = b"VVU-SOURCE-v1"
DOMAIN_CHAIN = b"VVU-CHAIN-v1"
GENESIS = hashlib.sha256(DOMAIN_CHAIN + b"GENESIS").hexdigest()


def canonicalize(obj) -> bytes:
    """RFC 8785 JCS approximation. [VERIFY] against JS canonicalize package."""
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False).encode("utf-8")


def compute_source_hash(data: dict) -> str:
    return hashlib.sha256(DOMAIN_SOURCE + canonicalize(data)).hexdigest()


def compute_chain_hash(prev: str, src_hash: str, seq: int) -> str:
    seq_bytes = int(seq).to_bytes(8, "big", signed=False)
    h = hashlib.sha256()
    h.update(DOMAIN_CHAIN)
    h.update(prev.encode("utf-8"))
    h.update(src_hash.encode("utf-8"))
    h.update(seq_bytes)
    return h.hexdigest()


def verify_chain(chain_path: str) -> bool:
    path = Path(chain_path)
    if not path.exists():
        print(f"FILE ERROR: {path} does not exist")
        return False

    try:
        lines = path.read_text().strip().splitlines()
    except Exception as e:
        print(f"FILE ERROR: cannot read {path}: {e}")
        return False

    if not lines:
        print("EMPTY CHAIN: no entries to verify")
        return False

    print(f"Verifying {len(lines)} entries from {path}")
    print(f"Expected GENESIS: {GENESIS[:16]}...")
    print()

    prev = GENESIS
    expected_seq = 0
    failures = []

    for i, line in enumerate(lines):
        try:
            body = json.loads(line)
        except json.JSONDecodeError as e:
            failures.append(f"Entry {i}: JSON parse error: {e}")
            break

        seq = body.get("seq")
        event = body.get("event", "?")
        data = body.get("data", {})

        # 1. SEQ check
        if seq != expected_seq:
            failures.append(f"SEQ_GAP at entry {i}: expected seq {expected_seq}, got {seq}")
            break

        # 2. prev_hash check
        if body.get("prev_hash") != prev:
            failures.append(
                f"CHAIN_LINK_BROKEN at seq {seq}: "
                f"prev_hash {body.get('prev_hash','')[:16]}... != expected {prev[:16]}..."
            )
            break

        # 3. source_hash check
        expected_src = compute_source_hash(data)
        if body.get("source_hash") != expected_src:
            failures.append(
                f"SOURCE_HASH_MISMATCH at seq {seq}: "
                f"stored {body.get('source_hash','')[:16]}... != computed {expected_src[:16]}..."
            )
            break

        # 4. chain_hash check
        expected_chain = compute_chain_hash(prev, expected_src, seq)
        if body.get("chain_hash") != expected_chain:
            failures.append(
                f"CHAIN_LINK_BROKEN at seq {seq}: "
                f"chain_hash {body.get('chain_hash','')[:16]}... != computed {expected_chain[:16]}..."
            )
            break

        print(f"  seq {seq:>3} · {event:<30} · source_hash {expected_src[:12]}... · chain_hash {expected_chain[:12]}... · OK")
        prev = body["chain_hash"]
        expected_seq += 1

    print()
    if failures:
        print("=" * 60)
        for f in failures:
            print(f"  FAIL: {f}")
        print("=" * 60)
        print(f"CHAIN BROKEN: {len(lines)} entries, failed at entry {i}")
        return False
    else:
        print(f"CHAIN INTACT: {len(lines)} entries verified")
        print(f"  Head: {prev[:24]}...")
        print(f"  Genesis: {GENESIS[:24]}...")
        print(f"  Domain: VVU-SOURCE-v1 / VVU-CHAIN-v1")
        print(f"No phone call to VVU. No API key. No trust. Just math.")
        return True


if __name__ == "__main__":
    chain_path = sys.argv[1] if len(sys.argv) > 1 else str(Path(__file__).parent / "logs" / "worm.jsonl")
    ok = verify_chain(chain_path)
    sys.exit(0 if ok else 1)
