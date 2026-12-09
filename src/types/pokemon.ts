export interface NamedAPIResource {
  name: string
  url: string
}

export interface PokemonListResponse {
  count: number
  next: string | null
  previous: string | null
  results: NamedAPIResource[]
}

export interface PokemonType {
  slot: number
  type: NamedAPIResource
}

export interface PokemonStat {
  base_stat: number
  effort: number
  stat: NamedAPIResource
}

export interface PokemonSprites {
  front_default: string | null
  other?: {
    "official-artwork"?: {
      front_default: string | null
    }
  }
}

export interface Pokemon {
  id: number
  name: string
  height: number
  weight: number
  types: PokemonType[]
  stats: PokemonStat[]
  sprites: PokemonSprites
  species: NamedAPIResource
}
export interface FlavorTextEntry {
  flavor_text: string
  language: NamedAPIResource
}

export interface PokemonSpecies {
  id: number
  name: string
  flavor_text_entries: FlavorTextEntry[]
  evolution_chain: { url: string } | null
  habitat: NamedAPIResource | null
}

export interface ChainLink {
  species: NamedAPIResource
  evolves_to: ChainLink[]
}

export interface EvolutionChain {
  id: number
  chain: ChainLink
}

export interface TypeDetail {
  name: string
  pokemon: { slot: number; pokemon: NamedAPIResource }[]
}

// Bentuk respons generation, pokemon-habitat, dan pokemon-color
export interface SpeciesGroup {
  name: string
  pokemon_species: NamedAPIResource[]
}
