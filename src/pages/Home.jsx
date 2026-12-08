import { useEffect, useState } from 'react'
import { Database, LoaderCircle, AlertTriangle } from 'lucide-react'

import Hero from '../components/Hero'
import SearchBar from '../components/SearchBar'
import TypeFilter from '../components/TypeFilter'
import PokemonCard from '../components/PokemonCard'
import { getPokemons } from '../services/pokemonApi'

export default function Home() {

  const [pokemons, setPokemons] = useState([])
  const [search, setSearch] = useState('')
  const [type, setType] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    getPokemons()
      .then((data) => {
        if (active) setPokemons(data)
      })
      .catch(() => {
        if (active) {
          setError('No se pudieron cargar los Pokémon.')
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const filteredPokemons = pokemons.filter((pokemon) => {

    const query = search.toLowerCase().trim()

    const matchesSearch =
      pokemon.name.includes(query) ||
      String(pokemon.id).includes(query) ||
      String(pokemon.id).padStart(3, '0').includes(query)

    const matchesType =
      type === 'all' ||
      pokemon.types.some((item) => item.type.name === type)

    return matchesSearch && matchesType
  })

  return (
    <main className="mx-auto max-w-7xl px-5 py-8">

      <Hero />

      <section className="mt-12">

        <div className="mb-6 flex flex-wrap items-center
          justify-between gap-4">

          <div>
            <div className="mb-2 flex items-center gap-2
              font-tech text-sm tracking-widest text-accent">
              <Database size={18} />
              DATABASE // 001
            </div>

            <h2 className="font-display text-4xl
              font-bold italic">
              POKÉMON <span className="text-accent">INDEX.</span>
            </h2>
          </div>

          <SearchBar
            search={search}
            setSearch={setSearch}
          />

        </div>

        <TypeFilter
          type={type}
          setType={setType}
        />

        <div className="my-6 flex items-center
          justify-between border-b border-white/10 pb-4">

          <p className="font-tech text-sm
            tracking-widest text-muted">
            REGISTROS ENCONTRADOS:
            <span className="ml-2 font-bold text-accent">
              {filteredPokemons.length}
            </span>
          </p>

          <span className="font-tech text-sm text-muted">
            GEN // 01
          </span>

        </div>

        {loading ? (

          <div className="flex flex-col items-center
            justify-center gap-4 py-20">

            <LoaderCircle
              size={40}
              className="animate-spin text-accent"
            />

            <p className="font-tech tracking-widest text-muted">
              CARGANDO BASE DE DATOS...
            </p>

          </div>

        ) : error ? (

          <div role="alert" className="flex flex-col items-center
            gap-4 py-20 text-red-400">

            <AlertTriangle size={36} />
            <p>{error}</p>

            <button
              onClick={() => window.location.reload()}
              className="border border-accent px-5 py-2
                text-accent hover:bg-accent hover:text-black"
            >
              Reintentar
            </button>

          </div>

        ) : filteredPokemons.length === 0 ? (

          <div className="py-20 text-center">
            <p className="font-display text-2xl font-bold">
              NO SE ENCONTRARON RESULTADOS
            </p>

            <p className="mt-2 text-muted">
              Intenta con otro nombre, número o tipo.
            </p>
          </div>

        ) : (

          <div className="grid grid-cols-1 gap-5
            sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {filteredPokemons.map((pokemon) => (
              <PokemonCard
                key={pokemon.id}
                pokemon={pokemon}
              />
            ))}

          </div>

        )}

      </section>

    </main>
  )
}