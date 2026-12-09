import { TYPE_COLORS } from "@/components/TypeBadge"

export const MAX_TYPES = 2

export const GENERATIONS = [
  { id: 1, label: "Gen I (Kanto)" },
  { id: 2, label: "Gen II (Johto)" },
  { id: 3, label: "Gen III (Hoenn)" },
  { id: 4, label: "Gen IV (Sinnoh)" },
  { id: 5, label: "Gen V (Unova)" },
  { id: 6, label: "Gen VI (Kalos)" },
  { id: 7, label: "Gen VII (Alola)" },
  { id: 8, label: "Gen VIII (Galar)" },
  { id: 9, label: "Gen IX (Paldea)" },
]

// Habitat dari PokeAPI hanya terisi untuk Pokémon Gen I–III
export const HABITATS = [
  "cave",
  "forest",
  "grassland",
  "mountain",
  "rare",
  "rough-terrain",
  "sea",
  "urban",
  "waters-edge",
]

export const COLORS = [
  "black",
  "blue",
  "brown",
  "gray",
  "green",
  "pink",
  "purple",
  "red",
  "white",
  "yellow",
]

export const SORT_OPTIONS = [
  { value: "id-asc", label: "Number (lowest first)" },
  { value: "id-desc", label: "Number (highest first)" },
  { value: "name-asc", label: "Name (A–Z)" },
  { value: "name-desc", label: "Name (Z–A)" },
] as const

export type SortOption = (typeof SORT_OPTIONS)[number]["value"]
export const DEFAULT_SORT: SortOption = "id-asc"

export interface Filters {
  types: string[]
  gen: number | null
  habitat: string | null
  color: string | null
  sort: SortOption
}

// Baca filter dari URL, abaikan nilai yang tidak valid
export const parseFilters = (params: URLSearchParams): Filters => {
  const types = (params.get("type") ?? "")
    .split(",")
    .filter((t) => t in TYPE_COLORS)
    .slice(0, MAX_TYPES)
  const genNumber = Number(params.get("gen"))
  const gen = GENERATIONS.some((g) => g.id === genNumber) ? genNumber : null
  const habitat = params.get("habitat")
  const color = params.get("color")
  const sort = params.get("sort")

  return {
    types,
    gen,
    habitat: habitat && HABITATS.includes(habitat) ? habitat : null,
    color: color && COLORS.includes(color) ? color : null,
    sort: SORT_OPTIONS.some((o) => o.value === sort) ? (sort as SortOption) : DEFAULT_SORT,
  }
}

// Jumlah filter yang aktif (sort tidak dihitung)
export const countActiveFilters = (f: Filters): number =>
  f.types.length + (f.gen ? 1 : 0) + (f.habitat ? 1 : 0) + (f.color ? 1 : 0)

export const hasActiveFilters = (f: Filters): boolean =>
  countActiveFilters(f) > 0 || f.sort !== DEFAULT_SORT
