const API_URL = 'https://pokeapi.co/api/v2'

export async function getPokemons(limit = 151) {
  const response = await fetch(
    `${API_URL}/pokemon?limit=${limit}`
  )

  if (!response.ok) {
    throw new Error('Error al obtener los Pokémon')
  }

  const data = await response.json()

  const pokemons = await Promise.all(
    data.results.map(async (pokemon) => {
      const response = await fetch(pokemon.url)

      if (!response.ok) {
        throw new Error('Error al obtener el Pokémon')
      }

      return response.json()
    })
  )

  return pokemons
}