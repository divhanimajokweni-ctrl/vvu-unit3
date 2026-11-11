import Link from 'next/link'
import { Navbar } from '@/components/Navbar'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#e8e8ea] font-sans selection:bg-vvu-accent selection:text-black">
      <Navbar />
      <main className="max-w-7xl mx-auto py-12 px-4">
        <Hero />
        <SectorGrid />
        <FeatureCards />
        <DeployNotice />
      </main>
    </div>
  )
}

function Hero() {
  return (
    <section className="mb-16 text-center">
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
        VVU Core Estate v1.0<span className="text-vvu-accent">.</span>
      </h1>
      <p className="text-lg md:text-xl text-vvu-muted max-w-2xl mx-auto">
        Sovereign Digital Twin Architecture — WORM ledger, Bayesian fusion engine, and single-world state vector bus. Deployable simulation for negotiation-table demonstration.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link href="/worm" className="px-6 py-3 bg-vfu-accent text-black font-semibold rounded hover:bg-vuf-accentDim transition">
          WORM Ledger
        </Link>
        <Link href="/bayesian" className="px-6 py-3 border border-vuf-muted text-vuf-muted font-semibold rounded hover:bg-vuf-panel/50 transition">
          Bayesian Fusion
        </Link>
        <Link href="/world" className="px-6 py-3 border border-vuf-accent text-vuf-accent font-semibold rounded hover:bg-vuf-accent/20 transition">
          World Engine (3D)
        </Link>
      </div>
    </section>
  )
}

function SectorGrid() {
  const sectors = [
    { id: 'sector_1_urban', name: 'Urban Transit', sub: 'Free City Fleet', color: 'text-blue-400' },
    { id: 'sector_2_industrial', name: 'Industrial Bay', sub: 'Manufacturing Cell 03', color: 'text-orange-400' },
    { id: 'sector_3_biomechanical', name: 'Biomechanical Arena', sub: 'Athletic Performance', color: 'text-purple-400' },
    { id: 'sector_4_geospatial', name: 'SkySense Earth', sub: 'Observation Grid', color: 'text-green-400' },
  ]
  return (
    <section className="mb-16">
      <h2 className="text-2xl font-bold mb-8 text-vuf-accent">Four Sectors — One World Bus</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {sectors.map((s) => (
          <div key={s.id} className="p-6 rounded-xl border border-vuf-panel/50 bg-[#141417]/50 hover:border-vuf-accent/30 transition">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-2 rounded-full" className={s.color} />
              <span className="text-sm font-mono text-vuf-muted uppercase tracking-wider">{s.id}</span>
            </div>
            <h3 className="text-xl font-bold mb-1">{s.name}</h3>
            <p className="text-sm text-vuf-muted">{s.sub}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function FeatureCards() {
  const features = [
    {
      title: 'WORM Ledger',
      desc: 'Hash-chained audit ledger. Every state change is non-repudiable and RFC 8785 canonical.',
      icon: '🔗',
    },
    {
      title: 'Bayesian Fusion',
      desc: 'Multi-channel Bayesian sensor fusion with InnovationGatedKalmanFilter (≥5× innovation gating).',
      icon: '🧠',
    },
    {
      title: 'Single World Bus',
      desc: 'One world state vector bus. Four sectors. One Merkle root. Fail-closed 500ms timeout.',
      icon: '🌐',
    },
    {
      title: 'Fail-Closed Doctrine',
      desc: 'Sensor absence = SENSOR_ABSENT. No interpolation, no defaults, no hallucination.',
      icon: '🛡️',
    },
  ]
  return (
    <section className="mb-16">
      <h2 className="text-2xl font-bold mb-8 text-vuf-accent">Architecture Principles</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f) => (
          <div key={f.title} className="p-6 rounded-xl border border-vuf-panel/50 bg-[#141417]/50">
            <div className="text-2xl mb-3">{f.icon}</div>
            <h3 className="text-lg font-bold mb-2">{f.title}</h3>
            <p className="text-sm text-vuf-muted leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function DeployNotice() {
  return (
    <section className="border border-vuf-accent/30 bg-[#141417]/30 rounded-xl p-8">
      <h3 className="text-lg font-bold mb-3 text-vuf-accent">Deployment-Ready</h3>
      <p className="text-sm text-vuf-muted mb-4">
        This simulation is built on Next.js 14 and deploys to Vercel with zero configuration. All code is written under the VVU license for sovereign digital twin infrastructure. Use this as the reference implementation when negotiating surface integrations.
      </p>
      <div className="flex gap-4">
        <code className="bg-[#141417] px-3 py-1 rounded text-sm text-vuf-accent">vercel deploy</code>
        <code className="bg-[#141417] px-3 py-1 rounded text-sm text-vuf-accent">npm run build</code>
      </div>
    </section>
  )
}
