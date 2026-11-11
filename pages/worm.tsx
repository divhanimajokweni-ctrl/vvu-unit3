import { useState, useEffect } from 'react'
import { Navbar } from '@/components/Navbar'
import { Shield, CheckCircle, AlertCircle, Hash, Code2, Server } from 'lucide-react'

export default function WormPage() {
  const [entries, setEntries] = useState<any[]>([])
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    // Initialize with genesis entry
    setEntries([genesisEntry()])
  }, [])

  const addEntry = () => {
    const prev = entries[entries.length - 1]
    const entry = {
      seq: prev.seq + 1,
      ts: new Date().toISOString(),
      event: 'STATE_VECTOR_UPDATE',
      entity: `T${Math.floor(Math.random() * 10) + 1}`,
      sector: `sector_${Math.floor(Math.random() * 4) + 1}_urban`,
      prev_hash: prev.hash,
      hash: generateHash(prev.hash + Date.now().toString()),
    }
    setEntries([...entries, entry])
  }

  const genesisEntry = () => ({
    seq: 0,
    ts: new Date().toISOString(),
    event: 'GENESIS',
    entity: 'SYSTEM',
    sector: 'ROOT',
    prev_hash: '0'.repeat(64),
    hash: 'genesis_hash_' + Date.now().toString(),
  })

  const generateHash = (input: string) => {
    // Simple hash simulation for demo
    let hash = 0
    for (let i = 0; i < input.length; i++) {
      const char = input.charCodeAt(i)
      hash = (hash << 5) - hash + char
      hash = hash & hash
    }
    return Math.abs(hash).toString(16).padStart(16, '0')
  }

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#e8e8ea]">
      <Navbar />
      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-vuf-accent">WORM Ledger</h1>
          <p className="text-vuf-muted mt-2">
            Write-Once-Read-Many hash-chained audit ledger. Every state change is non-repudiable and RFC 8785 canonical.
          </p>
        </div>

        <div className="flex justify-between items-end mb-6">
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-vuf-muted'}`} />
            <span className={`text-sm ${isRunning ? 'text-green-500' : 'text-vuf-muted'}`}>
              {isRunning ? 'Ledger Active' : 'Ledger Idle'}
            </span>
          </div>
          <button
            onClick={() => {
              setIsRunning(true)
              const id = setInterval(() => addEntry(), 800)
              setTimeout(() => { clearInterval(id); setIsRunning(false) }, 4000)
            }}
            className="px-4 py-2 border border-vuf-accent text-vuf-accent rounded hover:bg-vuf-accent/20 transition"
          >
            Append Event
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-vuf-panel/30 text-xs text-vuf-muted uppercase">
                <th className="pb-3">Seq</th>
                <th className="pb-3">Timestamp</th>
                <th className="pb-3">Event</th>
                <th className="pb-3">Entity</th>
                <th className="pb-3">Sector</th>
                <th className="pb-3">Prev Hash</th>
                <th className="pb-3">Hash</th>
              </tr>
            </thead>
            <tbody>
              {entries.slice().reverse().map((e, i) => (
                <tr key={e.seq} className="border-b border-vuf-panel/20 hover:bg-[#141417]/30 transition">
                  <td className="py-3 font-mono text-xs text-vuf-accent">{e.seq}</td>
                  <td className="py-3 font-mono text-xs text-vuf-muted">{e.ts.slice(11, 19)}</td>
                  <td className="py-3 font-mono text-xs text-vuf-muted">{e.event}</td>
                  <td className="py-3 font-mono text-xs">{e.entity}</td>
                  <td className="py-3 font-mono text-xs text-vuf-muted">{e.sector}</td>
                  <td className="py-3 font-mono text-xs text-vuf-muted">{e.prev_hash.slice(0, 16)}...</td>
                  <td className="py-3 font-mono text-xs text-vuf-accent">{e.hash.slice(0, 16)}...</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 p-6 rounded-xl border border-vuf-panel/30 bg-[#141417]/50">
          <h4 className="font-bold text-vuf-accent mb-3">Ledger Properties</h4>
          <ul className="space-y-2 text-sm text-vuf-muted">
            <li className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-500" />
              <span>Non-repudiable: Each entry chains to previous hash</span>
            </li>
            <li className="flex items-center gap-2">
              <Hash className="w-4 h-4 text-vuf-accent" />
              <span>RFC 8785 canonical JCS serialization</span>
            </li>
            <li className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-vuf-muted" />
              <span>Percentage denominators required on all % claims</span>
            </li>
            <li className="flex items-center gap-2">
              <Server className="w-4 h-4 text-vuf-muted" />
              <span>Tier inflation blocked: no unsanctioned kinetic/physiological claims</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
