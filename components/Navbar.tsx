import Link from 'next/link'

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-vuf-panel/30 bg-[#0a0a0b]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-vuf-accent font-bold text-xl tracking-tight">VVU</span>
            <span className="text-sm font-mono text-vuf-muted uppercase tracking-tighter">core estate v1.0</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm text-vuf-muted hover:text-white transition">Home</Link>
            <Link href="/worm" className="text-sm text-vuf-muted hover:text-white transition">WORM Ledger</Link>
            <Link href="/bayesian" className="text-sm text-vuf-muted hover:text-white transition">Bayesian Fusion</Link>
            <Link href="/world" className="text-sm text-vuf-muted hover:text-white transition">World Engine</Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
