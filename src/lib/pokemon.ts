import type { ChainLink, NamedAPIResource } from "@/types/pokemon"

export const getIdFromUrl = (url: string): number => {
  const parts = url.split("/")
  return Number(parts[parts.length - 2])
}

export const formatName = (name: string): string => {
  const words = name.split("-")
  const capitalized = words.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  return capitalized.join(" ")
}

export const formatNumber = (id: number): string => {
  const padded = String(id).padStart(3, "0")
  return `#${padded}`
}
export const getArtworkUrl = (id: number): string =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`

// Teks dari PokeAPI berisi \f, \n, dan soft hyphen dari game aslinya
export const cleanFlavorText = (text: string): string =>
  text.replace(/[\f\n\r\u00ad]/g, " ").replace(/\s+/g, " ").trim()

// Ubah tree evolusi menjadi tahapan: [[bulbasaur], [ivysaur], [venusaur]]
// Cabang (mis. Eevee) tetap dalam satu tahap: [[eevee], [vaporeon, jolteon, ...]]
export const flattenEvolutionChain = (chain: ChainLink): NamedAPIResource[][] => {
  const stages: NamedAPIResource[][] = []
  let current: ChainLink[] = [chain]
  while (current.length > 0) {
    stages.push(current.map((link) => link.species))
    current = current.flatMap((link) => link.evolves_to)
  }
  return stages
}
