# ISO 10816 Vibration Severity Boundaries

This document defines the vibration severity classification per ISO 10816-1 (Mechanical vibration — Evaluation of machine vibration by measurements on non-rotating parts) and ISO 10816-3 (for rotating machinery). These boundaries are used by the VVU Core Estate failure-detection circuit breakers to determine when machinery vibration exceeds safe operating limits.

## ISO 10816-1 / ISO 10816-3 Severity Zones

For machines in the 15 kW to 300 kW power range (rigid foundations):

| Zone | Classification | Vibration Velocity RMS (mm/s) | Action Required |
|------|---------------|-------------------------------|-----------------|
| A    | New machinery good | 0.71 – 1.12 | Acceptable for new machines |
| B    | Unrestricted long-term operation | 1.12 – 1.80 | Unrestricted long-term operation |
| C    | Short-term operation permissible | 1.80 – 2.80 | Short-term only; investigate cause |
| D    | Damage risk — immediate action | > 2.80 | Reduce load; shut down immediately |

## VVU Severity Mapping

| VVU State | ISO Zone | RMS mm/s | Action |
|-----------|----------|----------|--------|
| `NOMINAL` | A | < 1.12 | Normal operation |
| `CAUTION` | B | 1.12 – 1.80 | Monitor closely |
| `WARNING` | C | 1.80 – 2.80 | Schedule maintenance |
| `CRITICAL` | D | > 2.80 | Fail-closed: halt machinery |

## Integration with VVU Core Estate

The `RULE_VIBRATION_LIMIT` rule (referenced in `RULES_ENGINE.csv`) evaluates each machinery entity's `Vibration_Velocity_RMS` against its assigned ISO 10816 zone based on machine class:

```
RULE_VIBRATION_LIMIT: Vibration_Velocity_RMS <= Max_Vibration_RMS(ISO_Zone)
FAIL_CLOSED: HALT_AND_CRASH, ERR_VIBRATION_EXCEEDED
```

If `Vibration_Velocity_RMS` exceeds the Zone D threshold (2.80 mm/s), the rule returns `FAIL`, draw authorization is revoked, and the WORM ledger records the event with `ERR_VIBRATION_EXCEEDED`.

## References

- ISO 10816-1:2020 — Mechanical vibration — Evaluation of machine vibration by measurements on non-rotating parts — Part 1: General guidelines
- ISO 10816-3:2009 — Mechanical vibration — Evaluation of machine vibration by measurements on non-rotating parts — Part 3: Industrial machines with nominal power above 15 kW and nominal speeds between 120 rpm and 15000 rpm when measured in situ
- ISO 20816-1:2016 — (Supersedes ISO 10816-1)
