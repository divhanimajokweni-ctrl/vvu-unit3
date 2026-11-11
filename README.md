# VVU Core Estate v1.0 — Simulation

Vercel-deployable simulation of the VVU Core Estate v1.0 sovereign digital twin
architecture. Built for negotiation-table demonstration under the VVU license.

## Features

- **WORM Ledger** — Hash-chained audit ledger with RFC 8785 canonical serialization
- **Bayesian Fusion Engine** — Multi-channel sensor fusion with InnovationGatedKalmanFilter (≥5× gating)
- **Single World Engine** — Four sectors, one state vector bus, fail-closed 500ms timeout
- **Photorealistic Binding** — Three.js 3D viewer with industrial asset models
- **Digital Twin Data Table** — Live entity state vector table

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/divhanimajokweni-ctrl/vvu-core-estate-simulation)

### Manual Deploy

```bash
cd vercel-deploy
npm install
npm run build
vercel deploy
```

### Local Development

```bash
cd vercel-deploy
npm install
npm run dev
```

Open `http://localhost:3000`

## Architecture

| Module | File | Purpose |
|--------|------|---------|
| WORM Ledger | `pages/worm.tsx` | Hash-chained audit ledger |
| Bayesian Fusion | `pages/bayesian.tsx` | Multi-channel sensor fusion |
| World Engine | `pages/world.tsx` | 4-sector world state vector bus |

## License

MIT License — Copyright (c) 2026 Venture Vision Ubuntu (VVU)

## Compliance

- Fail-closed doctrine: no sensor fusion without verified consensus
- POPIA §26: biometric data processed in volatile RAM only
- No biometric retention beyond 60 minutes
- Text CC-BY-4.0, code MIT
