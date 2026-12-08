import { Code2 } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="mt-12 border-t
      border-white/10 bg-surface">

      <div className="mx-auto flex max-w-7xl flex-col
        items-center justify-between gap-4 px-5 py-8
        md:flex-row">

        <div>
          <h2 className="font-display text-xl
            font-bold italic">
            POKÉ<span className="text-accent">DEX.</span>
          </h2>

          <p className="mt-1 text-xs text-muted">
            Portales Web II
          </p>
        </div>

        <div className="flex items-center gap-2
          font-tech text-sm text-muted">

          <Code2 size={18} className="text-accent" />
          María Yanes

        </div>

        <a
          href="https://pokeapi.co/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-tech text-sm text-accent
            hover:underline"
        >
          POWERED BY POKÉAPI
        </a>

      </div>

    </footer>
  )
}