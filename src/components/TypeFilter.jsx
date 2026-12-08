import { SlidersHorizontal } from 'lucide-react'

const types = {
  all: 'Todos',
  normal: 'Normal',
  fire: 'Fuego',
  water: 'Agua',
  electric: 'Eléctrico',
  grass: 'Planta',
  ice: 'Hielo',
  fighting: 'Lucha',
  poison: 'Veneno',
  ground: 'Tierra',
  flying: 'Volador',
  psychic: 'Psíquico',
  bug: 'Bicho',
  rock: 'Roca',
  ghost: 'Fantasma',
  dragon: 'Dragón',
  dark: 'Siniestro',
  steel: 'Acero',
  fairy: 'Hada'
}

export default function TypeFilter({ type, setType }) {
  return (
    <div className="flex flex-wrap items-center gap-2">

      <SlidersHorizontal
        size={20}
        className="mr-2 text-accent"
      />

      {Object.entries(types).map(([value, label]) => (
        <button
          key={value}
          type="button"
          aria-pressed={type === value}
          onClick={() => setType(value)}
          className={`border px-4 py-2 font-tech
            text-sm font-bold uppercase transition-colors
            ${
              type === value
                ? 'border-accent bg-accent text-black'
                : 'border-white/10 bg-surface text-muted hover:border-accent hover:text-accent'
            }`}
        >
          {label}
        </button>
      ))}

    </div>
  )
}