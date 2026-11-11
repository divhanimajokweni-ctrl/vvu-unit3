# VVU Core Estate Timing Thresholds

This document defines all timing thresholds used by the VVU Core Estate architecture, including fail-closed timeouts, watchdog intervals, circuit-breaker windows, and sensor heartbeat intervals.

## 500ms Fail-Closed Timeout (Single World Engine)

The `SingleWorldEngine` enforces a **500ms maximum staleness** on any entity's state vector. If an entity has not published a valid state vector update within 500ms, the engine:

1. Revokes draw authorization for that entity
2. Transitions the renderer to fail-closed state (red wireframe at last proven position)
3. Emits a WORM receipt with `ERR_SENSOR_STALE`
4. Does NOT interpolate or hallucinate the missing state

```python
# core/single_world_engine.py
self.max_stale_ms = 500.0  # 500ms timeout
```

```javascript
// JavaScript equivalent check
const isStale = Date.now() - lastUpdate > 500;
if (isStale) {
    setFailState(true); // fail-closed
}
```

## Circuit-Breaker Timing Thresholds

| Threshold | Value | Component | Action on Exceed |
|-----------|-------|-----------|------------------|
| Entity state staleness | 500ms | SingleWorldEngine | Fail-closed: revoke draw auth |
| Bayesian innovation gate | ≥5× | SamAdamsFusionEngine | `CONFLICT_FLAG`, widen posterior variance |
| Circuit-breaker trip | 15s | Watchdog | Full system halt |
| Sensor heartbeat interval | 250ms | Sensor daemon | Expected tick interval |
| WORM ledger commit | 100ms | WORMLedger | Max time to hash-chained commit |
| Render frame budget | 16.67ms | 3D Viewer | 60 FPS target; drop frame if exceeded |
| Argo smart routing patch | <1000ms | Cloudflare API | Timeout on zone setting change |

## Bayesian Fusion Timing

| Parameter | Value | Description |
|-----------|-------|-------------|
| Innovation gate | ≥5× | InnovationGatedKalmanFilter rejects measurements >5× the innovation threshold |
| Posterior update rate | 250ms | Matches sensor heartbeat |
| Conflict detection window | 5 sequential ticks | Channel divergence >2.5 for 5 ticks triggers conflict flag |
| Circuit-breaker cooldown | 30s | After trip, system remains halted for 30s minimum |

## Watchdog Timing

| Stage | Threshold | Action |
|-------|-----------|--------|
| Warning | 10s since last heartbeat | Log warning, continue |
| Critical | 15s since last heartbeat | Halt all machinery, revoke draw auth |
| Recovery | 30s cooldown | System remains halted; manual reset required |

## Integration Notes

- All timing values are configurable via `core/tier.py` `SessionContext`
- The 500ms fail-closed timeout is the primary safety threshold and must not be increased without architecture review
- Timing violations are recorded in the WORM ledger with SHA-256 receipts
- Tier inflation prevention: timing thresholds cannot be lowered (made more lenient) without higher authorization tier
