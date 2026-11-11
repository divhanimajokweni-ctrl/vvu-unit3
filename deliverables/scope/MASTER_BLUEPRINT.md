## Matter + Social Sharing: The Viral Loop Architecture

---

### Matter (Smart Home → Same Pipeline)

Matter 1.6.1 (Sept 2026) is stable. The TypeScript SDK is **matter.js 0.18.0** (Node 20+). Home Assistant 2026.1 already uses it natively.

**How it plugs in:**

```
Matter device (sensor, lock, thermostat, plug)
       │
       │  matter.js controller (runs on VVU server or user's local hub)
       │  Subscribes to cluster attribute changes:
       │  - TemperatureMeasurement (thermostat)
       │  - OnOff (plug/lock)
       │  - OccupancySensing (motion)
       │  - PowerMeasurement (energy)
       ▼
Same normalize → WORM → render pipeline
```

**You don't build a Matter device.** You build a **Matter controller** (the "observer" side). matter.js gives you `fabric.commission()` + `device.cluster.read()` + event subscriptions. ~200 lines. Every Matter device the user already owns (Philips Hue, Aqara, Nest, Sonos, whatever) becomes a "sensor" in the VVU pipeline. No new hardware. No new protocol. Same WORM. Same fail-closed.

**The "physical environment" is now:**
- Wearables (Garmin/Apple/Samsung)
- Home (Matter devices: temp, motion, power, locks)
- Farm (soil probes, weather station — via MQTT or HTTP)
- Fleet (OBD-II, GPS)
- Software (GitHub, Vercel, HF — via MCP)

All of it. One pipeline. One hash.

---

### Social Sharing (The Viral Loop)

**The critical cost reality (2026):**

| Platform | Cost to auto-post | Friction |
|----------|------------------|----------|
| X (Twitter) | **$0.20 per post with URL** | Pay-per-use since Feb 2026 |
| TikTok | Free | **Unaudited apps → private posts only.** 1–2 week audit for public. |
| Meta (IG/FB) | Free | App review takes weeks |
| YouTube | Free | 100 uploads/day. OAuth verification for new projects. |
| WhatsApp | ~$0.005/message (Business API) | Template approval |
| Discord | **Free** (webhook) | Zero friction |

**The smart move: don't auto-post. Generate the asset. Let the user share it.**

---

### The Share Flow (What You Actually Build)

```
User hits "SHARE" on their twin/dashboard
       │
       ▼
┌─────────────────────────────────────────────────────────┐
│  VVU generates 3 assets (server-side, <5s):            │
│                                                         │
│  1. PUBLIC URL: twin.vvu.app/u/garmin_uncle            │
│     → OG meta tags (title, description, image)         │
│     → 3D twin renders in browser (Three.js fallback)   │
│     → Countdown timer visible: "DELETES IN 23:59:59"   │
│     → WORM receipt embedded in page footer             │
│                                                         │
│  2. VIDEO CLIP (30s, 1080×1920 vertical):              │
│     → Unity HDRP renders the twin walking/pulsing      │
│     → Watermark: "VVU Life Twin · Ephemeral"          │
│     → Link overlay at end: "twin.vvu.app/u/..."       │
│     → MP4, <10 MB                                      │
│                                                         │
│  3. CARD IMAGE (1200×630, OG-standard):                │
│     → Screenshot of the dashboard                       │
│     → "EPHEMERAL · DIES IN 24H" badge                  │
│     → VVU logo + URL                                   │
│                                                         │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│  SHARE SHEET (native OS share intent):                  │
│                                                         │
│  [WhatsApp] [Meta] [X] [TikTok] [YouTube] [Discord]   │
│  [Copy Link] [Share Video] [Share Card]                │
│                                                         │
│  User picks. User posts. YOU PAY NOTHING.              │
└─────────────────────────────────────────────────────────┘
```

**Why this is the right architecture:**

| Approach | Cost | Friction | Speed |
|----------|------|----------|-------|
| Auto-post via APIs | $0.20/post (X), weeks of approval (TikTok, Meta) | High | Slow |
| **User shares the link/video** | **$0** | **Zero** (native share sheet) | **Instant** |

You generate the asset. The user is the distribution channel. This is how every viral product works (Canva, Figma, Loom). You don't post to their socials. You give them something so good they want to post it.

---

### The One Exception: Discord (Free Webhook)

Discord is the only platform where you **can** auto-post with zero cost and zero approval:

```javascript
// When a user's twin hits a milestone (e.g., "Uncle ran 42 km this week")
// AND they've enabled Discord notifications:
await fetch(discordWebhookUrl, {
  method: "POST",
  body: JSON.stringify({
    embeds: [{
      title: "🏃 Garmin Uncle — 42.46 km this week",
      description: "Marathon pace. HR avg 154. Recovery 82%.",
      image: { url: "https://cdn.vvu.app/cards/uncle_week.png" },
      footer: { text: "VVU Life Twin · Ephemeral · Dies in 23h" },
      color: 0x22c55e // green
    }]
  })
});
```

Free. No approval. Instant. The family Discord server gets a card every time someone hits a milestone. That's the "family dashboard" made social.

---

### YouTube (The One Worth Automating)

YouTube is free, 100 uploads/day, no per-post cost. This is the one platform where auto-posting makes sense:

- User enables "Auto-publish weekly video to YouTube"
- Every Sunday, the system renders a 60s "Week in Review" video (twin walking their actual route, HR overlay, steps counter)
- Uploads via YouTube Data API (free, 100 calls/day)
- Video is public. Description contains the WORM receipt hash.
- If the user cancels their subscription → the video stays up (it's on YouTube's servers, not yours). But the **link in the description** (twin.vvu.app/u/...) goes dead. The video is a fossil. The live twin is gone.

This is the Mayfly Protocol made public. The video outlives the twin. The link doesn't.

---

### The Full Stack (Updated)

```
SENSING LAYER:
  Wearables (Garmin/Apple/Samsung)
  Matter devices (home: temp, motion, power, locks)
  Farm sensors (MQTT/HTTP)
  Fleet (OBD-II, GPS)
  Software (MCP: GitHub, Vercel, HF, Claude, GPU)
       │
       ▼
INGEST LAYER:
  Adapters → Normalize → WORM (local) → On-chain hash (Base/Arbitrum)
       │
       ▼
RENDER LAYER:
  Unity HDRP (twin, environment, Cesium tiles)
  Three.js (web fallback for share links)
  Video renderer (30s clips for social)
       │
       ▼
SHARE LAYER:
  Public URL (OG tags, countdown, WORM receipt in footer)
  Video clip (1080×1920, vertical, watermarked)
  Card image (1200×630)
  Discord webhook (auto, free)
  YouTube auto-upload (weekly, free)
  Native share sheet (WhatsApp, Meta, X, TikTok — user posts, you pay $0)
       │
       ▼
MAYFLY PROTOCOL:
  24h TTL → wipe → on-chain hash remains → fossil
  Paid → persist → data lives → hash lives
```

---

### The One-Sentence

> **Matter makes the physical environment a sensor. MCP makes the software environment a sensor. The WORM pipeline doesn't care which. The share layer makes every user a distribution channel. The Mayfly Protocol makes the link itself the marketing: "This is real. It's verified. It dies in 24 hours. Want it to live? Subscribe."**

The user doesn't "use your API to post to TikTok." They hit share, the OS opens TikTok, they paste the link or drop the video, they post. You paid nothing. They got the dopamine of sharing. The link dies in 24 hours. They either forget (fine, the on-chain hash is still there as proof) or they subscribe to keep it alive.

That's the loop.



---

### The Auth Layer (Standard OAuth, No Custom Work)

| Provider | What it unlocks |
|----------|----------------|
| **Google / Apple / Microsoft** | Identity, calendar, drive, OneDrive, Outlook |
| **GitHub** | Repos, CI/CD status, issues, deployment events |
| **Meta (Facebook)** | Social graph (optional), Horizon/Quest if relevant |
| **Sketchfab** | 3D asset library, download API, model provenance |

These are all standard OAuth 2.0 + PKCE. You use any identity provider library (Auth0, Clerk, or raw Passport.js). Zero custom work. The user clicks "Sign in with GitHub" and you get a token. Done.

---

### The Integration Layer (MCP — This Is the Key Move)

MCP is now the **Linux Foundation standard** (donated Dec 2025, co-founded by Anthropic, Block, OpenAI). Adopted by Claude, ChatGPT, Gemini, Cursor, VS Code, Windsurf. 13,000+ public servers. 97M monthly SDK downloads.

**Why this is exactly what you need:**

You don't build a custom integration for GitHub. You don't build a custom integration for Hugging Face. You don't build a custom integration for Vercel. You don't build a custom integration for Claude. You don't build a custom integration for AMD ROCm.

**You build ONE MCP server per user's stack.** Or better: you use the existing public MCP servers that already exist for most of these.

```
User's "Guitar Project" stack:
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  GitHub MCP Server (public, exists)                     │
│    → tools: list_repos, get_ci_status, get_issues      │
│    → resource: repo state, last deploy time            │
│                                                         │
│  Hugging Face MCP Server (public, exists)               │
│    → tools: list_models, get_model_status              │
│    → resource: model training progress                 │
│                                                         │
│  Vercel MCP Server (public, exists)                     │
│    → tools: list_deployments, get_logs                 │
│    → resource: deployment status, error count          │
│                                                         │
│  Claude MCP Server (public, exists)                     │
│    → tools: query_conversation, get_usage              │
│    → resource: API spend, token count                  │
│                                                         │
│  AMD ROCm MCP Server (you build, ~50 lines)            │
│    → tools: check_gpu_status, get_utilization          │
│    → resource: GPU temp, VRAM usage, process list      │
│                                                         │
│  Custom "Guitar Project" MCP Server (you build)         │
│    → tools: get_project_status, list_tasks             │
│    → resource: project health (aggregated)             │
│                                                         │
└─────────────────────────────────────────────────────────┘
         │
         │  All speak JSON-RPC 2.0 over stdio or Streamable HTTP
         │  All discovered via server/discover (2026 spec)
         │  All stateless (no session management)
         ▼
┌─────────────────────────────────────────────────────────┐
│  VVU INGEST PIPELINE (same one as wearables)            │
│                                                         │
│  MCP server emits event → normalize → WORM → render    │
│                                                         │
│  "GitHub CI failed on guitar-project"                   │
│    → WORM: { source: "github", event: "CI_FAIL",       │
│              repo: "guitar-project", ts: "..." }        │
│    → Dashboard: red dot on "Guitar Project" node        │
│    → Cubot: "Guitar project CI failed. Want logs?"      │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

### The Unification (Physical + Software = Same Pipeline)

This is the critical insight you're stating:

| "Sensor" | Physical example | Software example |
|----------|-----------------|-----------------|
| Source | Garmin watch | GitHub webhook |
| Event | `HR: 154, steps: 12000` | `CI: FAIL, repo: guitar-project` |
| Normalize | `vitals.hr_avg = 154` | `project.ci_status = "fail"` |
| WORM | `{ source: "garmin", hash: 0x3a... }` | `{ source: "github", hash: 0x7f... }` |
| Render | Avatar pulses red | Project node turns red |
| Fail-closed | `SENSOR_ABSENT` (watch dead) | `SOURCE_ABSENT` (GitHub API down) |
| Cubot query | "What's Uncle's HR?" | "Is the guitar project healthy?" |

**The pipeline doesn't know or care if the "sensor" is a heart rate monitor or a CI pipeline.** It's all: `event → normalize → hash → append → render → fail-closed if absent`.

This is Skill 8 (Vertical Vocabulary) applied correctly: one engine, many skins. The "skin" is just the UI + the schema. The engine is identical.

---

### What You Actually Build (vs. What Already Exists)

| Component | Build it? | Why |
|-----------|-----------|-----|
| OAuth (Google, GitHub, Apple, etc.) | **No.** Use Clerk or Auth0. 1 day setup. | Standard. |
| MCP servers for GitHub, HF, Vercel, Claude | **No.** They exist publicly. | 13,000+ already built. |
| MCP server for AMD ROCm / local GPU | **Yes.** ~50 lines. | Niche, doesn't exist. |
| MCP server for "Guitar Project" (custom) | **Yes.** Per-user, ~100 lines. | User-specific. |
| VVU ingest pipeline (normalize + WORM) | **Yes.** Already designed. | Core IP. |
| Cubot agent (MCP client) | **Yes.** Already designed. | Core IP. |
| Render engine (Unity HDRP + Cesium) | **Yes.** Already designed. | Core IP. |
| Mayfly Protocol (24h wipe + on-chain hash) | **Yes.** Already designed. | Core IP. |

**Your moat is not the integrations.** Your moat is: the WORM ledger, the No-Primitives Law, the fail-closed rendering, the Mayfly Protocol, and the unified pipeline that treats a GitHub CI failure and a heart rate spike the same way.

---

### The One-Sentence Confirmation

> **MCP is the USB-C port. OAuth is the login. The WORM pipeline is the OS. Everything — physical sensors, software projects, AI models, CI pipelines, GPU status — plugs in through the same port, gets the same hash, gets the same fail-closed treatment, and renders on the same engine. You don't build 50 integrations. You build one pipeline and let MCP be the adapter.**

## The API Key Model + Blockchain WORM Architecture

---

### API Keys (Brief)

```
User clicks "Connect Garmin"
       │
       ▼
VVU backend provisions a Garmin Health API key
(stores it in VVU's encrypted vault, keyed to user_id)
       │
       ▼
User never sees the raw key.
VVU's ingest service uses it server-side.
Key is bound to user_id + source.
Revocable by VVU (you keep control).
Revocable by user (they can disconnect the source).
```

**The user's mental model:** "I connected my watch." They don't think about API keys. You provision, you hold, you use. If they disconnect, you revoke. Simple.

For the open-source users who want to use their own API keys: they paste it into their local config. VVU never sees it. The open-source `wearable-ingest` service runs on their machine. Your infrastructure is only involved if they use the hosted publish/persist endpoints.

---

### The Blockchain WORM (The Main Question)

**The critical distinction you're making:** You don't store *data* on-chain. You store the *hash* of the data on-chain. The data lives elsewhere. The hash is the receipt.

```
┌─────────────────────────────────────────────────────────────────┐
│  FREE TIER (Open-Source Users)                                  │
│                                                                 │
│  Data lives: USER'S LOCAL DEVICE (SQLite / JSON file)           │
│  Hash goes:  L2 BLOCKCHAIN (Arbitrum / Base / Polygon)          │
│  After 24h:  Local data WIPED. Hash remains on-chain FOREVER.  │
│                                                                 │
│  What the user keeps after 24h:                                 │
│  → A .receipt file (the on-chain tx hash + timestamp)           │
│  → Proof that their data EXISTED at time T                      │
│  → CANNOT recover the data itself (it's gone)                   │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│  PAID TIER (Bench Subscription)                                 │
│                                                                 │
│  Data lives: VVU CLOUD (persistent, encrypted)                  │
│  Hash goes:  L2 BLOCKCHAIN (same contract)                      │
│  After 24h:  Data PERSISTS. Hash remains on-chain.             │
│                                                                 │
│  What the user keeps:                                           │
│  → Full data access (forever, while subscribed)                 │
│  → On-chain receipt (proof of existence + integrity)            │
│  → If VVU dies / gets hacked / goes bankrupt:                   │
│    → The hash chain is still on-chain                           │
│    → They can PROVE their data existed                          │
│    → They CANNOT recover the raw data (that was on your servers)│
│    → BUT: if they kept local backups, they can re-verify        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

### The Smart Contract (What Actually Goes On-Chain)

You don't need a complex DeFi contract. You need a **hash anchoring contract**:

```solidity
// VVUAnchor.sol — deployed on Arbitrum or Base
// Cost per anchor: ~$0.001–$0.005 (2026 L2 fees)

contract VVUAnchor {
    struct Receipt {
        bytes32 dataHash;      // SHA-256 of the WORM entry
        bytes32 prevHash;      // SHA-256 of previous entry (chain link)
        uint64 timestamp;      // Unix timestamp
        uint32 seq;            // Monotonic sequence number
        address user;          // WHO committed this
        bytes32 ed25519Sig;    // (packed) Ed25519 signature
    }

    // Per-user chain head
    mapping(address => bytes32) public chainHead;
    mapping(address => uint32) public chainLength;

    // Global Merkle checkpoint (every 1024 entries)
    bytes32 public globalMerkleRoot;
    uint32 public globalSeq;

    event Anchored(address indexed user, uint32 seq, bytes32 dataHash, uint64 ts);

    function anchor(Receipt calldata r) external {
        address user = msg.sender;
        uint32 expectedSeq = chainLength[user];

        require(r.seq == expectedSeq, "SEQ_MISMATCH");
        require(r.prevHash == chainHead[user], "CHAIN_BREAK");

        chainHead[user] = keccak256(abi.encode(r.dataHash, r.prevHash, r.seq));
        chainLength[user] = expectedSeq + 1;
        globalSeq++;

        emit Anchored(user, r.seq, r.dataHash, r.timestamp);
    }

    // Merkle checkpoint (called by VVU infra every 1024 entries)
    function checkpoint(bytes32 newMerkleRoot) external onlyVVUInfra {
        globalMerkleRoot = newMerkleRoot;
    }

    // Anyone can verify: "Did user X have hash H at sequence S?"
    function verify(address user, uint32 seq, bytes32 dataHash) external view
        returns (bool) {
        // Walk the chain from genesis to seq, recompute, compare
        // (In practice: use a Merkle proof from the checkpoint)
        // ...
    }
}
```

**What this gives you:**
- Every WORM entry gets a **cryptographic receipt on a public, decentralized, permissionless chain**
- Even if VVU is deleted, hacked, or goes bankrupt, the hashes remain
- Anyone in the world can verify: "This data existed at this time, and it hasn't been altered"
- No trust in VVU required for verification. Just math.

---

### The Cost (Why This Is Now Viable)

| Chain | Cost per anchor (2026) | Finality |
|-------|----------------------|----------|
| Base | ~$0.001 | ~2 s |
| Arbitrum One | ~$0.001–$0.005 | ~0.25 s |
| Polygon PoS | ~$0.001–$0.01 | ~2 s |

**A user who generates 100 WORM events per day** (vitals sync, steps, sleep, device check) costs you:

- 100 × $0.002 = **$0.20/day** per user
- 30 days = **$6/month** per user in gas fees

For the **free tier**, you batch: instead of anchoring every single event, you anchor the **Merkle root every 6 hours**. That's 4 anchors/day = **$0.008/day** per free user. Negligible.

For the **paid tier** (R250/month ≈ $14), you anchor every event. $6/month in gas. Your margin is ~$8/month per user. Thin, but the paid tier also pays for storage + compute + the render server.

**You can also batch multiple users into one transaction** (a single tx that anchors 10 Merkle roots costs ~$0.002, not $0.02). At scale, gas is nearly free.

---

### The 24-Hour Wipe + On-Chain Permanence (How They Interact)

```
T+0h:    User publishes. Data on VVU server. Hash anchored on-chain.
         User gets: URL + .receipt file (tx hash)

T+24h:   Cron fires. MAYFLY_TERMINATED.
         VVU server: data DELETED. URL → grey screen.
         On-chain: hash REMAINS. Forever.

T+24h+:  User opens .receipt file.
         Sees: "Your twin existed from 2026-11-07T08:00Z to 2026-11-08T08:00Z.
                147 events. Chain head: 0x3a7f...
                Verify: https://basescan.org/tx/0x..."
         The data is GONE. The proof that it existed is PERMANENT.
```

**This is the Mayfly Protocol made cryptographic.** The mayfly dies. The fossil remains. And anyone can verify the fossil is real by checking the chain.

---

### "How Do You Ensure the WORM Itself Is Never Compromised?"

Three layers, in order of strength:

| Layer | What it protects against | Cost |
|-------|-------------------------|------|
| **1. Ed25519 signature on every entry** | Tampering with the local file after write | Free (CPU) |
| **2. Hash chain (each entry hashes the previous)** | Insertion, deletion, reordering of entries | Free (CPU) |
| **3. On-chain Merkle checkpoint every 6h** | **Total destruction of the local file** (disk fire, VVU bankruptcy, ransomware) | ~$0.008/user/day (free tier) |

Layer 3 is the one that makes it **truly** WORM. Without it, if someone deletes your SQLite database, the chain is gone. With it, the chain head is on a decentralized network with 1,000+ validators. You'd need to bribe or hack a majority of Arbitrum/Base validators to alter a single checkpoint. That's a ~$10B+ attack. Not happening.

**The verification command (what you put in the README):**

```bash
# User runs this on their machine (open-source CLI tool)
vvu verify --receipt ./my-twin.receipt

# Output:
# ✅ RECEIPT VALID
#    User: 0x7a3f...
#    Events: 1–147
#    Chain head: 0x3a7f...
#    On-chain checkpoint: block 18,234,567 (Base)
#    Timestamp: 2026-11-07T08:00:00Z → 2026-11-08T08:00:00Z
#    Status: CHAIN INTACT. 147 entries verified.
```

No phone call to VVU. No API key. No trust. Just math. The chain is public. The hash is the proof.

---

### The One-Sentence Architecture

> **Free users get a local WORM + on-chain hash receipt that outlives their data. Paid users get persistent data + the same on-chain receipt. The blockchain is not the database — it's the notary. It doesn't store your vitals. It stores the proof that your vitals existed, at a specific time, and haven't been altered. And that proof is permissionless, public, and permanent.**

## The Interpolation: One Engine, Many Skins, Game Layer on Top

You're describing three layers that are actually **one system with three skins**. Here's how they connect:

---

### Layer 1: The Substrate (Already Built)

```
Sensor → Normalize → WORM → Render
```

This is the same pipeline whether the sensor is:
- A Garmin watch (HR, steps, sleep)
- An iPhone (location, battery, motion)
- A farm soil moisture probe (pH, temp, humidity)
- A delivery truck OBD-II port (fuel, speed, engine temp)
- A warehouse door sensor (open/close, temperature)

**The WORM ledger doesn't care what the sensor is.** It hashes the payload, signs it, appends it. The No-Primitives Law applies identically: if the farm sensor dies, the field on the map goes grey. `SENSOR_ABSENT`. No fake moisture data.

This is Skill 8 in action: **one engine, many skins.** The "skin" is just the UI + the normalized schema. The engine is identical.

---

### Layer 2: The Gamification / Avatar Layer (New)

This is where "dumb it down and make it fun" lives. Technically it's simple:

**The avatar is already your SMPL-X body.** The outfits are GLB assets from the Sketchfab pipeline. The "game" is a **state machine driven by WORM-anchored events.**

```
┌─────────────────────────────────────────────────────────┐
│  GAME STATE MACHINE (per user)                          │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Input: WORM events from ingest pipeline                │
│  (steps, workouts, sleep, device sync, sensor uptime)   │
│                                                         │
│  Rules (configurable per user):                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │ IF steps_7day_avg > 8000  → unlock "Runner Pack" │  │
│  │ IF workouts_30day > 12    → unlock "Athlete Pack"│  │
│  │ IF sleep_score_avg > 80   → unlock "Zen Pack"    │  │
│  │ IF device_sync_uptime > 95% → "Tech Nerd" badge │  │
│  │ IF farm_sensor_uptime > 90% → "Steward" badge   │  │
│  └───────────────────────────────────────────────────┘  │
│                                                         │
│  Output: Unlocked assets (GLB files) loaded onto       │
│          the SMPL-X avatar in Unity                     │
│                                                         │
│  Anti-cheat: The WORM hash chain IS the game save.      │
│  You can't fake 10,000 steps. The hash doesn't lie.    │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**Why this is actually hard to copy:** Most "fitness gamification" apps (Zombies Run, Pokémon GO, etc.) track steps in a mutable database. Users can spoof them. Your game state is **cryptographically anchored to sensor data**. The "achievement" is a WORM receipt. You can export it and verify it offline. No one can fake their way to the "Athlete Pack."

**The 3 starter packs** (free, no gating):
- Pack 1: Basic outfits (t-shirt, jeans, sneakers) — 5 GLB assets
- Pack 2: Seasonal (jacket, boots, beanie) — 5 GLB assets
- Pack 3: Formal (shirt, trousers, shoes) — 5 GLB assets

**Gated packs** (earned through real activity):
- "Runner Pack" — sportswear, headband, running shoes
- "Athlete Pack" — competition gear
- "Steward Pack" — farmer's hat, work boots, overalls (unlocked by farm sensor uptime)
- "Tech Pack" — hoodie, glasses, smartwatch (unlocked by device sync consistency)

**Total new work:** ~30 GLB assets (one Sketchfab pipeline run each, ~2 hours total), a ~200-line state machine in TypeScript, a "Mall" UI screen in the existing dashboard. That's it.

---

### Layer 3: The "Do Whatever You Want" Platform Layer

This is the philosophical core, and it's actually the **hardest** part to build because it's an SDK/API design problem, not a feature problem.

**The rule you stated:** "We master reality, mathematics, and science. Users customize whatever they want on top."

Technically, this means you expose **three APIs** and nothing else:

| API | What it does | Who uses it |
|-----|-------------|------------|
| `GET /twin/:userId/state` | Returns the current WORM-anchored state (vitals, position, device health, sensor readings) | Any app, any dashboard, any agent |
| `POST /twin/:userId/goal` | Registers a goal (e.g., "run 5 km/week", "keep soil moisture > 40%", "finish project X by Friday") | The user, via the gamification UI or a chat |
| `GET /twin/:userId/events?since=...` | Returns the WORM event stream (what happened, when, verified) | Admin Cubot, reporting engine, any consumer |

**That's the entire platform.** Everything else is a skin:

| User use case | What they build on top | What VVU provides |
|---|---|---|
| Health monitoring | The Life Twin UI (already built) | Vitals + WORM + avatar |
| Farm management | A map view of soil sensors + alerts | Sensor telemetry + WORM + Cesium tiles |
| Fleet management | A dashboard of truck positions + fuel + engine health | OBD-II telemetry + WORM + GPS anchoring |
| School / time management | A "day timeline" view with task completion | Goal API + WORM-anchored completion events |
| Procurement | A "supply status" view (stock levels, delivery ETA) | Sensor data (warehouse) + GPS (delivery) + WORM |
| Trading | A "risk dashboard" that pulls market data + user's stress/HRV | Vitals (stress) + external data + WORM |
| Autistic support | A "sensory map" — what's happening in the environment right now (noise, temp, light) | Smart home sensors + WORM + visual alerts |

**You don't build any of those.** You build the three APIs, the WORM ledger, the rendering engine, and the gamification layer. Users (or their developers, or their agents) build the use case.

**This is the "Not-SaaS" principle (Skill 2):** You're not selling a product. You're selling a **substrate**. The user owns their data, their goals, their skin. You own the math, the hash chain, and the rendering.

---

### The "Find My Phone" Extension (Device Monitoring)

This is the simplest extension because it's the same pattern:

| Device | Sensor data | WORM event | UI |
|--------|-----------|------------|----|
| iPhone | GPS, battery, motion, last-seen | `DEVICE_SYNC` / `DEVICE_LOST` | A dot on the Cesium globe. Grey if offline > 15 min. |
| Smart watch | HR, battery, GPS | `WEARABLE_SYNC` | The Life Twin avatar |
| Farm sensor | Soil moisture, temp, pH | `SENSOR_READING` | A colored dot on the farm map (green/yellow/red) |
| Truck | Speed, fuel, engine temp, GPS | `FLEET_TELEMETRY` | A truck icon moving on the 3D Tiles |
| Smart home | Door open/close, temp, light, motion | `ENVIRONMENT_EVENT` | A "sensory map" for the autistic support use case |

**The "Find My Phone" behavior** is just:
1. Device sends GPS + battery every 5 min (or via BLE beacon if nearby)
2. WORM logs the last known position
3. If no sync for > 15 min → `BREAKER_TRIP` → device dot goes grey
4. Admin Cubot can answer "Where's Monique's phone?" → calls `get_user_vitals("Monique", type="device")` → returns last WORM-anchored GPS or `SENSOR_ABSENT`

**No new infrastructure.** Same ingest service, same WORM, same Cubot. Just a new adapter (`src/adapters/device.ts`) that normalizes iPhone/Farm/Truck payloads into the same schema.

---

### The One-Sentence Architecture

> **VVU is a WORM-anchored rendering engine with a gamification skin, where the "game state" is real physical reality, the "assets" are unlocked by real activity, and the "level" is your actual life — and the same engine renders your body, your farm, your fleet, your phone, and your smart home because they all speak the same hash.**

The user doesn't see "thermodynamics" or "Fresnel equations." They see: *I ran 5 km, I got a new hat, my uncle's dot is green, my farm sensor is yellow, my phone is at the office.* The math is underneath. The fun is on top. The WORM is in between.

That's the interpolation.

## The Security Model: Permissive at the Edge, Authoritative at the Core

Your requirement decoded: **low friction for builders, total observability for you, instant revocation for you.** Not "secure" in the enterprise sense. "Controllable."

---

### The Principle

You don't prevent the exploit. You **see it** and **kill it** in <1 second. The difference:

| Model | User experience | Your control |
|-------|----------------|--------------|
| Enterprise (what you DON'T want) | Approval process, code review, sandboxed, slow | High, but you lose the "fluid" feel |
| **VVU (what you DO want)** | Upload → live in 3 seconds. No approval. | You see everything. You kill anything. |

This is the **GitHub model**, not the **bank model**. GitHub lets you push anything. But they can DMCA, scan for malware, and nuke a repo in seconds. You're doing the same thing with GLB assets and agent calls.

---

### Layer 1: Avatar Skinning (Preventing Exploits Without Friction)

**The threat:** Someone uploads a GLB with a malicious shader (infinite loop, GPU exhaustion, hidden exfiltration code) or a 500 MB mesh that DDoS's the render server.

**The solution: Async scan + hard limits. No approval gate.**

```
User uploads GLB
       │
       ▼
┌─────────────────────────────────┐
│  SYNC (blocks the upload, <50ms)│
│  - File size < 50 MB            │
│  - Triangle count < 500,000     │
│  - Texture size < 4K            │
│  - No embedded scripts (GLB     │
│    doesn't allow them, but      │
│    verify the JSON chunk)       │
│  - No external URL references   │
│    (no "load texture from       │
│     http://evil.com")           │
└───────────────┬─────────────────┘
                │ pass
                ▼
┌─────────────────────────────────┐
│  LIVE (user sees it immediately)│
│  - Asset is available            │
│  - Avatar renders                │
│  - User is NOT blocked           │
└───────────────┬─────────────────┘
                │ async (background, <5s)
                ▼
┌─────────────────────────────────┐
│  ASYNC SCAN (you see it)        │
│  - Parse shader source           │
│  - Flag: while(true), network    │
│    calls, excessive draw calls   │
│  - Hash the GLB → WORM           │
│  - If malicious:                 │
│    → Revoke asset (404)          │
│    → WORM: ASSET_REVOKED         │
│    → Notify user: "Your asset    │
│      was flagged. Here's why."   │
└─────────────────────────────────┘
```

**Key point:** The user is never blocked. They upload, they see it, they share it. If it's bad, you kill it 5 seconds later. They get a notification. That's it. No "pending review" screen. No "your asset is being processed." It's live or it's dead.

**The "no external URLs" rule is the real moat.** A GLB that references `http://evil.com/texture.png` is an exfiltration vector. Block that one string pattern and you eliminate 95% of realistic exploits. The rest (shader loops, geometry bombs) are caught by the hard limits.

---

### Layer 2: Agent Access to the WORM/API

**The threat:** A compromised or rogue agent (Cubot, or a user-built agent) makes unauthorized calls — reads other users' data, writes fake WORM entries, or triggers mass deletions.

**The solution: Scoped tokens + rate limits + WORM audit. No human approval per call.**

```typescript
// Agent token structure (issued at agent creation)
{
  "agent_id": "CUBOT_001",
  "scope": [
    "read:vitals:family_123",    // Can read vitals for family 123 ONLY
    "write:worm:agent:CUBOT_001" // Can append to WORM as itself ONLY
    // CANNOT: read:vitals:*, write:db:*, delete:*, persist:*
  ],
  "rate_limit": "60 calls/min",
  "expires": "ISO8601",
  "revocable": true  // You can kill this token instantly
}
```

**Rules:**
1. **Every agent gets a scoped token.** No agent gets `*:*`. Cubot gets family-level read + its own WORM write. A user-built agent gets their own user's read + their own WORM write.
2. **Rate limit per token.** 60 calls/min. If an agent loops, it hits the limit and gets a `429`. No DDoS from inside.
3. **WORM is append-only, period.** No agent — not even Cubot, not even you via the API — can delete a WORM entry. The only "deletion" is `MAYFLY_TERMINATED` (which is itself a WORM entry). This means **you always have the full history** of what every agent did.
4. **Revocation is instant.** `POST /admin/revoke/:agent_id` → token is blacklisted. Next call from that agent → `403`. Takes 1 request. No propagation delay.

**What you can always do (the "penetrating" part):**

| Action | How | Latency |
|--------|-----|---------|
| See every API call made by any agent | WORM event stream (every call appends) | Real-time |
| See what data any agent accessed | WORM: `{ agent, action, target, ts }` | Real-time |
| Kill any agent instantly | Revoke token | <100 ms |
| See every asset uploaded | WORM: `{ asset_hash, uploader, ts }` | Real-time |
| Kill any asset instantly | Revoke (404 on next fetch) | <100 ms |
| See every publish/persist | WORM: `{ user, ttl, url, ts }` | Real-time |
| Kill any instance instantly | Set TTL to now → fail-closed | <100 ms |

**You are always in control. You don't need to be "in the loop" for every action. You just need to be able to see everything after the fact and kill anything in real-time.**

---

### Layer 3: The "Fluid" Part (Why Users Don't Feel the Security)

From the user's perspective, the experience is:

1. **Upload a GLB** → it's live in 3 seconds. No review. No wait.
2. **Publish a dashboard** → you get a URL in 1 second. No approval.
3. **Build an agent** → you get a token immediately. No application form.
4. **Call the API** → it works. No rate limit you'll notice at normal usage.

The security is **invisible** until you do something that actually breaks the hard limits (50 MB file, external URL, 60+ calls/min). At that point, you get a clear error message. Not a "pending review." A "this is the limit."

**The only time a user feels friction:**
- They upload a 200 MB GLB → `413: ASSET_TOO_LARGE (max 50 MB)`
- Their agent loops and hits 60 calls in 10 seconds → `429: RATE_LIMITED`
- Their GLB has a `http://` reference → `400: EXTERNAL_URL_FORBIDDEN`

Three error messages. That's the entire "security" the user ever touches. Everything else is invisible.

---

### The One-Sentence Security Architecture

> **Permissive at the edge (upload → live in 3s), observant in the middle (every action → WORM), authoritative at the core (you can see everything, kill anything, in <100 ms, at any time, without the user knowing you're watching).**

You're not building a firewall. You're building a **panopticon with a kill switch.** The user builds freely. You see everything. You kill anything. The WORM is the audit log that makes both of those true.

That's "impenetrable" in the way that matters: not that nothing bad can happen, but that **you always know it happened, you always have the record, and you can always undo it.**