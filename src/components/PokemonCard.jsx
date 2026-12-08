import { Weight, Ruler } from 'lucide-react'

const typeColors = {
  normal: '#A8A77A',
  fire: '#FF7043',
  water: '#42A5F5',
  electric: '#FDD835',
  grass: '#66BB6A',
  ice: '#80DEEA',
  fighting: '#EF5350',
  poison: '#AB47BC',
  ground: '#D4A373',
  flying: '#90CAF9',
  psychic: '#EC407A',
  bug: '#9CCC65',
  rock: '#BCAAA4',
  ghost: '#9575CD',
  dragon: '#7C4DFF',
  dark: '#9E9E9E',
  steel: '#B0BEC5',
  fairy: '#F48FB1'
}

export default function PokemonCard({ pokemon }) {

  const mainType = pokemon.types[0].type.name
  const color = typeColors[mainType] || '#A1A1AA'

  const image =
    pokemon.sprites.other?.['official-artwork']?.front_default
    || pokemon.sprites.front_default

  return (
    <article
      style={{ '--pokemon-color': color }}
      className="group relative overflow-hidden border
        border-white/10 bg-surface p-5 transition-all
        duration-300 hover:-translate-y-1
        hover:border-[var(--pokemon-color)]"
    >

      <div
        className="absolute left-0 top-0 h-1 w-12"
        style={{ backgroundColor: color }}
      />

      <div className="relative flex justify-between
        font-tech text-sm tracking-widest text-muted">

        <span>
          #{String(pokemon.id).padStart(3, '0')}
        </span>

        <span style={{ color }}>●</span>

      </div>

      <div className="relative flex h-48 items-center
        justify-center">

        <div
          className="absolute h-32 w-32 rounded-full
            opacity-15 blur-2xl"
          style={{ backgroundColor: color }}
        />

        <div className="absolute h-36 w-36 rounded-full
          border border-dashed border-white/10" />

        <img
          src={image}
          alt={pokemon.name}
          loading="lazy"
          className="relative h-44 w-44 object-contain
            transition-transform duration-300
            group-hover:scale-110"
        />

      </div>

      <h3 className="font-display text-2xl
        font-bold uppercase">
        {pokemon.name}
      </h3>

      <div className="mt-3 flex flex-wrap gap-2">

        {pokemon.types.map(({ type }) => (
          <span
            key={type.name}
            style={{
              color: typeColors[type.name],
              borderColor: typeColors[type.name],
              backgroundColor: `${typeColors[type.name]}15`
            }}
            className="border px-3 py-1 font-tech
              text-xs font-bold uppercase"
          >
            {type.name}
          </span>
        ))}

      </div>

      <div className="mt-5 grid grid-cols-2 gap-3
        border-t border-white/10 pt-4">

        <div className="flex items-center gap-2">
          <Weight size={18} style={{ color }} />

          <div>
            <p className="text-xs text-muted">Peso</p>
            <p className="font-tech text-lg font-bold">
              {pokemon.weight / 10} kg
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Ruler size={18} style={{ color }} />

          <div>
            <p className="text-xs text-muted">Altura</p>
            <p className="font-tech text-lg font-bold">
              {pokemon.height / 10} m
            </p>
          </div>
        </div>

      </div>

    </article>
  )
}