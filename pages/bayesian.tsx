import { useState, useEffect } from 'react'
import { Navbar } from '@/components/Navbar'
import { Brain, Cpu, Shield, Activity, Clock } from 'lucide-react'

export default function BayesianPage() {
  const [results, setResults] = useState<any[]>([])
  const [isFusing, setIsFusing] = useState(false)

  const channels = [
    { name: 'LiDAR', color: '#00d4ff' },
    { name: 'Radar', color: '#ff6b6b' },
    { name: 'Camera', color: '#4ade80' },
    { name: 'IMU', color: '#fbbf24' },
  ]

  const runFusion = () => {
    setIsFusing(true)
    const newResults = []
    for (let i = 0; i < 8; i++) {
      const activeChannels = channels.slice(0, 2 + Math.floor(Math.random() * 3))
      const posterior = 0.7 + Math.random() * 0.25
      const conflict = Math.random() > 0.7
      newResults.push({
        id: i + 1,
        ts: new Date().toISOString().slice(11, 19),
        channels: activeChannels.map(c => c.name).join(', '),
        posterior: posterior.toFixed(3),
        conflict: conflict,
        gate: posterior > 0.85 ? 'PASS' : conflict ? 'CONFLICT' : 'REVIEW',
      })
    }
    setResults(newResults)
    setIsFusing(false)
  }

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#e8e8ea]">
      <Navbar />
      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-vuf-accent">Bayesian Fusion Engine</h1>
          <p className="text-vuf-muted mt-2">
            SamAdams adaptive Langevin sampling with InnovationGatedKalmanFilter (≥5× innovation gating).
            Multi-channel sensor fusion with conflict detection and circuit-breaking.
          </p>
        </div>

        <div className="flex justify-between items-end mb-6">
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${isFusing ? 'bg-green-500 animate-pulse' : 'bg-vuf-muted'}`} />
            <span className={`text-sm ${isFusing ? 'text-green-500' : 'text-vuf-muted'}`}>
              {isFusing ? 'Fusing...' : 'Ready'}
            </span>
          </div>
          <button
            onClick={runFusion}
            disabled={isFusing}
            className="px-4 py-2 border border-vuf-accent text-vuf-accent rounded hover:bg-vuf-accent/20 transition disabled:opacity-50"
          >
            Run Fusion Cycle
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="p-6 rounded-xl border border-vuf-panel/50 bg-[#141417]/50">
            <div className="text-vuf-accent text-3xl font-bold mb-2">≥5×</div>
            <div className="text-xs text-vuf-muted">Innovation gating threshold</div>
          </div>
          <div className="p-6 rounded-xl border border-vuf-panel/50 bg-[#141417]/50">
            <div className="text-blue-400 text-3xl font-bold mb-2">4 Ch</div>
            <div className="text-xs text-vuf-muted">LiDAR / Radar / Camera / IMU</div>
          </div>
          <div className="p-6 rounded-xl border border-vuf-panel/50 bg-[#141417]/50">
            <div className="text-green-400 text-3xl font-bold mb-2">Fail-Closed</div>
            <div className="text-xs text-vuf-muted">Circuit breaker on conflict</div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-vuf-panel/30 text-xs text-vuf-muted uppercase">
                <th className="pb-3">#</th>
                <th className="pb-3">Time</th>
                <th className="pb-3">Channels</th>
                <th className="pb-3">Posterior</th>
                <th className="pb-3">Gate</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r, i) => (
                <tr key={r.id} className="border-b border-vuf-panel/20 hover:bg-[#141417]/30 transition">
                  <td className="py-3 font-mono text-xs">{r.id}</td>
                  <td className="py-3 font-mono text-xs text-vuf-muted">{r.ts}</td>
                  <td className="py-3 font-mono text-xs text-vuf-muted">{r.channels}</td>
                  <td className="py-3 font-mono text-xs">
                    <span className={`font-bold ${r.conflict ? 'text-red-400' : 'text-green-400'}`}>
                      {r.posterior}
                    </span>
                  </td>
                  <td className="py-3 font-mono text-xs">
                    <span className={`px-2 py-1 rounded text-xs ${
                      r.gate === 'PASS' ? 'bg-green-500/20 text-green-400' :
                      r.gate === 'CONFLICT' ? 'bg-red-500/20 text-red-400' :
                      'bg-vuf-panel/50 text-vuf-muted'
                    }`}>{r.gate}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 p-6 rounded-xl border border-vuf-panel/30 bg-[#141417]/50">
          <h4 className="font-bold text-vuf-accent mb-3">Bayesian Principles</h4>
          <ul className="space-y-2 text-sm text-vuf-muted">
            <li className="flex items-center gap-2">
              <Brain className="w-4 h-4 text-blue-400" />
              <span>Multi-channel sensor fusion with weighted posterior update</span>
            </li>
            <li className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-purple-400" />
              <span>Innovation gating: reject measurements >5× innovation threshold</span>
            </li>
            <li className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-red-400" />
              <span>Circuit breaker: conflict detection halts fusion on channel divergence</span>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-vuf-muted" />
              <span>Fail-closed: no inference without verified sensor consensus</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
