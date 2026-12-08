import { ScanLine, Zap } from 'lucide-react'

export default function Header() {
  return (
    <header className="border-b border-white/10 bg-background">
      <div className="mx-auto flex max-w-7xl items-center
        justify-between px-5 py-5">

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center
            justify-center bg-accent text-black">
            <ScanLine size={26} />
          </div>

          <div>
            <h1 className="font-display text-2xl
              font-bold italic tracking-tight">
              POKÉ<span className="text-accent">DEX</span>
            </h1>

            <p className="font-tech text-xs tracking-widest
              text-muted">
              DIGITAL DATABASE
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2
          font-tech text-sm text-accent">
          <Zap size={16} />
          <span>SYSTEM ONLINE</span>
        </div>

      </div>
    </header>
  )
}