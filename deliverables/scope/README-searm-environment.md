# VVU · SEARM Skills Environment

This archive contains the VVU/SEARM skills infrastructure: 18 AI agent skills,
the IVE (Integrated Verification Environment) dashboard code, the PDF
deliverables, and the scripts that generated them.

## Structure

```
vvu-searm-environment/
├── skills/                          # 18 AI agent skills (12 SEARM + 6 Photoreal)
│   ├── searm-no-primitives-law/         # Skill 1  · Estate/narrative distinction
│   ├── searm-local-first-architecture/  # Skill 2  · Not-SaaS, offline verifier
│   ├── searm-worm-chain/                # Skill 3  · RFC 8785 + Ed25519 + RFC 3161
│   ├── searm-cross-platform/            # Skill 4  · Tauri + Capacitor, mobile-first
│   ├── searm-dual-licensing/            # Skill 5  · Apache-2.0 + commercial
│   ├── searm-agent-memory/              # Skill 6  · File-based Markdown memory
│   ├── searm-fail-closed-monitoring/    # Skill 7  · 15s/60s windows, fail-closed
│   ├── searm-vertical-vocabulary/        # Skill 8  · One engine, many skins
│   ├── searm-read-only-edge/             # Skill 9  · OT/IT safety, read-only
│   ├── searm-claim-classification/        # Skill 10 · [MEASURED] [PUBLIC] [DEMO] [VERIFY]
│   ├── searm-popia-gxp/                   # Skill 11 · Salted hashes, consent, GxP
│   ├── searm-estate-drift-check/          # Skill 12 · Master gate (5-question check)
│   ├── photoreal-unity-hdrp/              # Skill 13 · Unity HDRP photoreal renderer
│   ├── sketchfab-3d-pipeline/             # Skill 14 · 10-stage GLB asset pipeline
│   ├── cartographic-realistic-ui/         # Skill 15 · Mapbox GL JS photoreal maps
│   ├── physical-environment-binding/      # Skill 16 · GPS, compass, AR, sun matching
│   ├── seamless-native-cross-platform/   # Skill 17 · Tauri + Capacitor packaging
│   └── photoreal-material-authoring/      # Skill 18 · PBR metallic-roughness materials
├── ive-dashboard/                  # Next.js 16 IVE dashboard source code
│   ├── src/
│   │   ├── app/                       # Routes + API endpoints
│   │   │   ├── page.tsx                  # The SPA spine (claim list + 4 tabs)
│   │   │   ├── layout.tsx                # Geist fonts + Toaster
│   │   │   ├── globals.css               # Dark VVU palette (OKLCH tokens)
│   │   │   └── api/                      # 10 API routes (state, seed, claims, etc.)
│   │   ├── components/
│   │   │   ├── ui/                       # shadcn primitives (50+ components)
│   │   │   └── ive/                      # 8 IVE panels + Borromean brand mark
│   │   ├── lib/
│   │   │   ├── db.ts                     # Prisma client singleton
│   │   │   ├── utils.ts                  # cn() helper
│   │   │   └── eis/                      # 8 EIS modules (pure TypeScript)
│   │   └── hooks/                       # use-toast, use-mobile
│   ├── prisma/schema.prisma          # 6 models (Claim, Evidence, Authorization, etc.)
│   ├── package.json                  # Next.js 16, React 19, Prisma 6
│   └── *.config.{ts,mjs,json}        # Build configs
├── scripts/                         # Collage + output builders
│   ├── build-skills-collage.py         # Generates the statistical collage PDF
│   ├── skills-collage.html             # Source HTML for the collage
│   ├── skills-output.html              # Source HTML for the output screenshots PDF
│   ├── skill-stats.json                # Extracted stats from all 18 skills
│   └── pitch.html                      # Source HTML for the manifesto PDF
└── deliverables/                    # Final PDFs + README
    ├── vvu-trust-os-README.md         # Public GitHub README (stripped/universal)
    ├── vvu-manifesto-v2-pitch.pdf      # Private pitch PDF (8 pages)
    ├── vvu-searm-skills-collage.pdf    # Statistical collage PDF (8 pages)
    └── vvu-searm-skills-output.pdf     # Output screenshots PDF (19 pages)
```

## The 5 Theorems (the spine of the EIS library)

1. **Evidence Bound** — Claim ≤ Evidence ≤ Verification ≤ Authorization ≤ Action
2. **N_ind Participation Ratio** — N_ind = (Σλᵢ)² / Σλᵢ² (RBF Gram matrix + Jacobi eigenvalues)
3. **Heat-Kernel Diffusion** — u_t = −κLu (graph Laplacian, CFL-stable explicit Euler)
4. **State-Lattice Closure** — state(c) = max{state(e)} capped by claimType, FALSIFIED incomparable
5. **Fail-Closed Operation** — loss of E → loss of V → loss of A → breaker trips

## How to use

### Install the skills

Each skill is a `SKILL.md` file with YAML frontmatter (name + description).
To install in your agent environment:
1. Copy the skill directory into your agent's skills folder
2. The agent will auto-detect the skill and trigger it on relevant work

### Run the IVE dashboard

```bash
cd ive-dashboard
bun install                          # or npm install
cp .env.example .env                 # set DATABASE_URL
bun run db:push                      # create the SQLite schema
bun run dev                          # start on http://localhost:3000
# Click "Seed demo" to populate 3 demonstration claims
```

### Regenerate the PDFs

```bash
cd scripts
python3 build-skills-collage.py      # regenerates skill-stats.json + skills-collage.html
# Then convert HTML → PDF with html2pdf-next.js or any Playwright-based converter
```

## License

- **Skills** — Apache-2.0 (open-source, attribution required)
- **IVE dashboard code** — Apache-2.0 (open-source)
- **3D assets** — CC-BY-4.0 where applicable (e.g., D-Max GLB by Şevki ÜNAL)
- **Private pitch PDF** — Confidential (Partners, Investors & Enterprise Pilots only)

## The One-Liner

> An auditor takes the `chain.json` file, runs `node verify-chain.js`, and gets
> `✅ CHAIN INTACT: 4,217 entries verified`. No phone call to SEARM. No API key.
> No trust. Just math.

---

VVU Trust OS · SEARM Substrate · November 2026
