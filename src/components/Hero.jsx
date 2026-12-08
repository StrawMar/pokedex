import { Crosshair, Globe, Activity } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden border
      border-white/10 bg-surface px-6 py-12 md:px-12">

      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(#a855f7 1px, transparent 1px), linear-gradient(90deg, #a855f7 1px, transparent 1px)',
          backgroundSize: '35px 35px'
        }}
      />

      <div className="absolute -right-20 -top-20 h-80
        w-80 rounded-full bg-secondary/20 blur-[100px]" />

      <div className="relative grid items-center
        gap-8 md:grid-cols-2">

        <div>
          <div className="mb-5 flex items-center gap-2
            font-tech text-sm tracking-widest text-accent">
            <Crosshair size={18} />
            KANTO REGION // GEN 01
          </div>

          <h2 className="font-display text-5xl font-bold
            italic leading-none tracking-tighter md:text-7xl">
            EXPLORE
            <br />
            THE <span className="text-accent">UNKNOWN.</span>
          </h2>

          <p className="mt-5 max-w-md text-sm
            leading-relaxed text-muted">
            Descubre el universo Pokémon. Explora especies,
            analiza sus habilidades y conoce el poder
            detrás de cada evolución.
          </p>

          <div className="mt-8 flex flex-wrap gap-6">
            <div className="flex items-center gap-3">
              <Globe className="text-accent" size={24} />

              <div>
                <p className="font-tech text-3xl font-bold">
                  151
                </p>
                <p className="font-tech text-xs
                  tracking-widest text-muted">
                  POKÉMON
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Activity className="text-secondary" size={24} />

              <div>
                <p className="font-tech text-3xl font-bold">
                  01
                </p>
                <p className="font-tech text-xs
                  tracking-widest text-muted">
                  GENERACIÓN
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative flex items-center
          justify-center">

          <div className="absolute h-56 w-56 rounded-full
            border border-dashed border-secondary/50
            md:h-72 md:w-72" />

          <div className="absolute h-44 w-44 rounded-full
            border border-accent/30 md:h-60 md:w-60" />

          <img
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png"
            alt="Gengar"
            className="relative z-10 w-60 object-contain
              drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]
              transition-transform duration-500
              hover:scale-110 md:w-80"
          />

          <span className="absolute bottom-0 right-0
            font-tech text-sm tracking-widest text-secondary">
            #094 // GENGAR
          </span>
        </div>

      </div>
    </section>
  )
}