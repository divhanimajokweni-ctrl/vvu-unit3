import { useEffect } from 'react'
import { Navbar } from '@/components/Navbar'
import { Globe, Layers, MapPin, Target } from 'lucide-react'

export default function WorldPage() {
  useEffect(() => {
    // Import Three.js dynamically to avoid SSR issues
    import('@react-three/fiber')
    import('@react-three/drei')
  }, [])

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#e8e8ea]">
      <Navbar />
      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-vuf-accent">Single World Engine</h1>
          <p className="text-vuf-muted mt-2">
            One World StateVector Bus. Four 3D sectors. Fail-closed 500ms timeout. One Merkle root.
          </p>
        </div>

        {/* 3D Viewport */}
        <div className="mb-8 aspect-video rounded-xl border border-vuf-panel/30 bg-[#050507] overflow-hidden relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-vuf-muted">
              <Globe className="w-16 h-16 mb-4 opacity-20" />
              <p>Three.js 3D World Viewport</p>
              <p className="text-xs text-vuf-muted mt-2">ISUZU D-Max • BMW M5 • Garmin • Industrial Fleet</p>
            </div>
          </div>
          <div className="absolute top-4 left-4">
            <div className="px-3 py-1 rounded bg-black/60 border border-vuf-accent/30 text-xs text-vuf-accent">
              SECTOR 1: URBAN — ACTIVE
            </div>
          </div>
          <div className="absolute top-4 right-4">
            <div className="px-3 py-1 rounded bg-black/60 border border-blue-400/30 text-xs text-blue-400">
              SECTOR 2: INDUSTRIAL — ACTIVE
            </div>
          </div>
          <div className="absolute bottom-4 left-4">
            <div className="px-3 py-1 rounded bg-black/60 border border-purple-400/30 text-xs text-purple-400">
              SECTOR 3: BIOMECHANICAL — ACTIVE
            </div>
          </div>
          <div className="absolute bottom-4 right-4">
            <div className="px-3 py-1 rounded bg-black/60 border border-green-400/30 text-xs text-green-400">
              SECTOR 4: GEOSPATIAL — ACTIVE
            </div>
          </div>
        </div>

        {/* State Vector Table */}
        <div className="mb-8">
          <h3 className="text-lg font-bold mb-4 text-vuf-accent">Live State Vector</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-vuf-panel/30 text-xs text-vuf-muted uppercase">
                  <th className="pb-3">Entity</th>
                  <th className="pb-3">Sector</th>
                  <th className="pb-3">X</th>
                  <th className="pb-3">Z</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Confidence</th>
                  <th className="pb-3">Rule</th>
                </tr>
              </tr>
            </thead>
            <tbody>
              {[
                { id: 'T01', name: 'Free City Delivery Truck', sector: 'Sector 1 — Urban', x: '12.5', z: '-45.0', status: 'DRIVING', conf: '0.96', rule: 'RULE_VEHICLE_SPEED' },
                { id: 'V01', name: 'ISUZU D-Max', sector: 'Sector 1 — Urban', x: '18.2', z: '-38.4', status: 'DRIVING', conf: '0.94', rule: 'RULE_VEHICLE_SPEED' },
                { id: 'R01', name: 'Cell 07 Arm', sector: 'Sector 2 — Industrial', x: '48.9', z: '71.3', status: 'CYCLING', conf: '0.91', rule: 'RULE_TORQUE_LIMIT' },
                { id: 'H01', name: 'Life Twin', sector: 'Sector 3 — Biomechanical', x: '45.2', z: '67.8', status: 'WALKING', conf: '0.99', rule: 'RULE_HEART_RATE' },
                { id: 'S01', name: 'Satellite', sector: 'Sector 4 — Geospatial', x: '0', z: '0', status: 'ORBITAL', conf: '0.99', rule: 'RULE_ORBIT_DECAY' },
              ].map((e, i) => (
                <tr key={e.id} className="border-b border-vuf-panel/20 hover:bg-[#141417]/30 transition">
                  <td className="py-3 font-mono text-xs">{e.id}</td>
                  <td className="py-3 font-mono text-xs">{e.name}</td>
                  <td className="py-3 font-mono text-xs text-vuf-muted">{e.sector}</td>
                  <td className="py-3 font-mono text-xs">{e.x}</td>
                  <td className="py-3 font-mono text-xs">{e.z}</td>
                  <td className="py-3 font-mono text-xs">
                    <span className={`px-2 py-0.5 rounded ${e.conf === '0.99' ? 'bg-green-500/20 text-green-400' : 'bg-vuf-panel/50 text-vuf-muted'}`}>
                      {e.conf}
                    </span>
                  </td>
                  <td className="py-3 font-mono text-xs text-vuf-muted">{e.rule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 rounded-xl border border-vuf-panel/30 bg-[#141417]/50">
          <h4 className="font-bold text-vuf-accent mb-3">World Engine Spec</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-vuf-muted">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-vuf-accent" />
              <span>4 sectors active</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-400" />
              <span>5 entities tracked</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-green-400" />
              <span>500ms fail-closed timeout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
