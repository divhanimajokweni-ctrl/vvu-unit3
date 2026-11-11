# AMD SEV-SNP Attestation Policy

This document defines the AMD SEV-SNP (Secure Encrypted Virtualization with Secure Nested Paging) attestation policy used by the VVU Core Estate hardware trust anchor. SEV-SNP provides memory integrity and launch protection for the TEE (Trusted Execution Environment) that hosts the WORM ledger and Bayesian fusion engine.

## SEV-SNP Policy Overview

The SEV-SNP policy governs:

1. **Launch measurement verification** — Each VM launch is measured into the SEV-SNP launch digest. The policy requires the launch digest to match the expected golden image hash before the VM is allowed to initialize the WORM ledger.

2. **Memory integrity** — SNP protects against memory reuse and remapping attacks by tracking page state in the RMP (Reverse Map Table). All policy violations trigger immediate VM termination.

3. **Attestation report validation** — The SEV-SNP attestation report (VMPCK-based) must be verified against the AMD root key chain before any sensitive operation (WORM commit, ledger seal).

## Policy Requirements

| Policy Item | Requirement | Enforcement |
|-------------|-------------|-------------|
| Launch digest match | Must match golden image hash | Hardware-enforced by AMD-SP |
| Memory page state | Must be VALID or RMP protected | SNP hardware |
| Attestation report validity | Must verify against AMD VCEK | Software validation on launch |
| TCB version | Must meet minimum TCB version | Checked on each attestation |
| Debug mode | Must be disabled in production | SNP hardware blocks debug in prod |
| SMT (Simultaneous Multithreading) | Must be disabled for isolation | Policy check on launch |

## SEV-SNP Integration with VVU Core Estate

```python
# Pseudocode: SEV-SNP attestation flow
def verify_sev_snp_attestation(report: bytes) -> bool:
    # 1. Verify report signature against AMD VCEK
    if not amd_verify(report):
        return False
    
    # 2. Check launch digest matches golden image
    if report.launch_digest != EXPECTED_LAUNCH_DIGEST:
        raise TierInflationError("Launch digest mismatch")
    
    # 3. Check TCB version meets minimum
    if report.tcb_version < MIN_TCB_VERSION:
        raise TierInflationError("TCB version too low")
    
    # 4. Check debug is disabled
    if report.debug_mode:
        raise TierInflationError("Debug mode not permitted")
    
    # 5. Check SMT is disabled
    if report.smt_enabled:
        raise TierInflationError("SMT must be disabled")
    
    return True
```

## MI300X Integration

The AMD MI300X GPU pipeline (`mi300x/amd-rocm-mi300x-tee-pipeline.py`) uses SEV-SNP to:

1. Attest the ROCm container environment before GPU context creation
2. Bind VRAM pages to the VM's RMP entries
3. Generate attestation reports for each inference batch
4. Verify hardware failure cannot be overridden by human vote (Article I §1.3 safeguard)

## Article I §1.3 Safeguard

> "Human vote cannot override hardware failure."

If SEV-SNP attestation fails at any point:
- The WORM ledger refuses to accept new commits
- The Bayesian fusion engine halts
- The 3D renderer transitions to fail-closed state
- No human override is permitted

## Policy Storage

The SEV-SNP policy is stored as a signed policy blob in the WORM ledger genesis block. Any attempt to modify the policy requires re-attestation of the entire VM chain.

## References

- AMD SEV-SNP Architecture Specification
- AMD Platform Security Processor (PSP) Documentation
- RFC 8785 (JCS Canonical JSON for attestation reports)
