# SEARM: Structural Evidence Assessment Research Monitor

**"Make physical reality rendered differently. Provably."**

This repository contains the complete architecture for a Local-First, Not-SaaS, Photorealistic Forensic Digital Twin.

## Architecture Overview
- **The Estate:** The physical sensors, pipes, and PLCs.
- **The Narrative:** The 2D SVG Schematic (`GodViewSchematic2D.tsx`) and the Photorealistic CesiumJS Viewer (`ForensicCourtroomViewer.tsx`).
- **The Proof:** The Ed25519 WORM Ledger (`verify-chain.js`).

## The Courtroom Guarantee
We do not ask the judge to trust the UI. We hand them the `chain.json` and the `verify-chain.js` script. They run it offline. They get `CHAIN INTACT: 4,217 entries verified`.

## Quick Start
1. Clone the repository.
2. Initialize the Vault: `python digital_twin_key_vault.py --interactive`
3. Boot the Edge Node: `python vvu_rocm_vram_and_tmux_setup.py --all`
4. Serve the Dashboard: `npm run dev`

## The Governing Doctrine
> The AI never overrides physics; if physical sensor readings contradict model inference, the system defaults to raw physics.
