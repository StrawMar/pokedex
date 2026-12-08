import { Search, X } from 'lucide-react'

export default function SearchBar({ search, setSearch }) {
  return (
    <div className="relative w-full md:max-w-md">

      <Search
        size={20}
        className="absolute left-4 top-1/2
          -translate-y-1/2 text-accent"
      />

      <input
        type="text"
        aria-label="Buscar Pokémon"
        placeholder="Buscar Pokémon por nombre o número..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border border-white/10
          bg-surface py-4 pl-12 pr-12 text-sm
          outline-none transition-colors
          placeholder:text-muted focus:border-accent"
      />

      {search && (
        <button
          type="button"
          aria-label="Limpiar búsqueda"
          onClick={() => setSearch('')}
          className="absolute right-4 top-1/2
            -translate-y-1/2 text-muted hover:text-accent"
        >
          <X size={18} />
        </button>
      )}

    </div>
  )
}