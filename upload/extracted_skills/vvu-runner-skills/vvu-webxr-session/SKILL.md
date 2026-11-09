---
name: vvu-webxr-session
description: Adds a WebXR immersive session to the Three.js VR chamber, rendering projected twin state and failing closed when data is stale or missing. Use when building or testing the immersive view.
---

# VVU WebXR Session

## Current state
`src/engine/VRSessionChamber.ts` is a Three.js scene with canvas slabs. No `navigator.xr` or XR session code exists.

## Procedure
1. Check `navigator.xr.isSessionSupported('immersive-vr')` and show a clear unsupported state if false.
2. Enable `renderer.xr` and use the session's animation loop. Do not mix `requestAnimationFrame` with the XR loop.
3. Render only the projection the client holds. The XR view reads the same `ClientView` as the 2D view.
4. Map state to visuals using the epistemic colour contract: PROVEN is the only state rendered as simulated-proven material; all others use blocked or inconclusive styling. Do not render interpolated or frozen motion as current.
5. On `DISCONNECTED` or `STALE`, remove motion and display the blocked state within one frame.
6. Test on a headset or the WebXR emulator. Record frame timing and the state transitions observed inside the session.

## Required traits
- WebXR session lifecycle, reference spaces, controller input.
- Performance budgeting: target stated frame rate and measured frame time.

## Access
- WebXR-capable headset or emulator. Without it, the skill is incomplete and must say so.

## Evidence to produce
- Screenshot or recording per state (PROVEN, STALE, DISCONNECTED, BLOCKED).
- Measured frame time on the stated device.

## Out of bounds
- Claiming immersion or haptic feedback works without a session run.
