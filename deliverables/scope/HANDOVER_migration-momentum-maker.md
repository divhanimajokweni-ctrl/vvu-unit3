# Handover — migration-momentum-maker (Estate II · Surface)

```
┌────────────────────────────────────────────────────────────────────┐
│  estate   : II · Surface                                           │
│  repo     : migration-momentum-maker                               │
│  duty     : the live, debuggable, lovable estate — 10 surfaces live│
│  punchline: "Live, debuggable, lovable — 10 estates fixed live."   │
└────────────────────────────────────────────────────────────────────┘
```

> **READ FIRST:** `AGENTS.md` and `roadmap.md` (in this repo's root).
> This handover is a map, not a substitute for those two files.

---

## Repository Identity

| field        | value |
|---|---|
| name         | `migration-momentum-maker` |
| url          | `https://github.com/divhanimajokweni-ctrl/migration-momentum-maker` |
| role         | Estate II · Surface (MAIN) |
| live app     | `https://migration-momentum-maker.lovable.app` |
| built with   | Lovable (migrated 1:1 from the Next.js single-page source) |
| routing      | one route (`/`), hash workspaces (`#/ive`, `#/twin`, `#/map`, ...) |
| data layer   | Lovable Cloud Postgres, 45-table migration from Prisma/SQLite |

---

## What Lives Here

This is the human-facing dashboard. It is where the doctrine becomes visible, clickable,
and debuggable.

- **The Lovable-migrated dashboard.** One route (`/`) that swaps workspaces by
  `location.hash`. The ten fixed surface aliases from the source's `keyboard-map.json`
  are preserved.
- **10 core workspaces ported** (Pass 1 complete). Spatial workspace verified live.
- **In-app simulated feeds.** Mini-service data (telemetry, vault-bridge, field-onboard,
  wildfire-mesh, mesh-demo) is recreated as in-app server-side simulated feeds polled by
  the client. **Never** external socket.io servers.
- **45-table Postgres migration.** Application IDs from the source are preserved as text
  primary keys. User-facing tables are public-read (anon SELECT); writes go through
  TanStack server routes/functions.
- **VVU visual language.** Near-black `#060806` ground, lime `#c8ff00` accent, uppercase
  tracked `vvu-label` typography. Tokens live in `src/styles.css` (ported from
  `src/app/globals.css`).

---

## Current State

- **Pass 1: complete.** 10 core workspaces ported; spatial verified live.
- **Pass 2: in progress.** 25 workspaces still to port.
- Records import is **pending user export** — blocked on owner-supplied data, not on
  engineering.
- The project is **connected to Lovable.** Commits sync back to the Lovable editor.

---

## How To Work In This Repo

1. **One route, hash workspaces.** The dashboard is ONE route (`/`) that swaps workspaces
   by `location.hash`. Do not split estate surfaces into separate routes — the keyboard
   map, command palette, and PiP bridge depend on hash routing.
2. **Hash workspaces, not path workspaces.** `#/ive`, `#/twin`, `#/map`, ... Preserve the
   ten fixed surface aliases.
3. **In-app feeds, never socket.io.** Mini-service data is recreated as in-app simulated
   feeds polled by the client. The target runtime cannot host long-lived socket.io
   services. This is a hard constraint, not a preference.
4. **Do not rewrite published git history.** This project is connected to Lovable.
   Force-pushing, rebasing, or squashing already-pushed commits rewrites history on
   Lovable's side and the user loses their project history. Keep the branch working;
   commits sync back to the Lovable editor.
5. **View-first rule (the architect's standing order).** On every estate page, asset view,
   twin, or map: the view takes center stage. No logs, no data-heavy text, no alerts, no
   receipts mixed into the view. Views and data are separate surfaces.
6. **Preserve the VVU dark tokens.** Near-black `#060806` ground, lime `#c8ff00` accent,
   uppercase tracked `vvu-label`. Components use these tokens and hex classes directly.
   Do not introduce a competing theme.
7. **Package versions are local.** TanStack (and all) package versions come from THIS
   project's `package.json` — never align them to the source archive's.

---

## Open Items

| pri | item | note |
|---|---|---|
| P1 | **Port the 25 remaining workspaces** (Pass 2). | Spatial verified live in Pass 1; the rest follow the same pattern. |
| P2 | **Records import.** | Pending user export — blocked on owner-supplied data. |
| P2 | **Provider secrets.** | Wire secrets for providers (e.g. Cesium Ion, Google Maps) into the Lovable environment; mirror the `.env` discipline of Estate I. Never commit. |

---

## Who To Ask

- **Architect / owner:** `@divhanimajokweni` (the human architect).
- Pass 2 sequencing, records import, and any history-rewriting need are owner decisions.
- When ownership or destination is unclear: stop and ask. Do not guess.

---

## Read First

1. `AGENTS.md` — the surface-estate agent protocol.
2. `roadmap.md` — Pass 1 / Pass 2 sequencing.
3. `searm-estate/org/UNIFIED_CORE_PUNCHLINE_CONSTITUTION.md` (Estate I) — the unified
   spine that governs all three estates.

---

*Live, debuggable, lovable. One route. In-app feeds. Preserve the dark tokens.*
