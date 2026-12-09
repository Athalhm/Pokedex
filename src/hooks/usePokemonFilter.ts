import { useMemo } from "react"
import { useQueries, useQuery } from "@tanstack/react-query"
import {
  getAllPokemonNames,
  getColor,
  getGeneration,
  getHabitat,
  getType,
} from "@/api/pokemon"
import { getIdFromUrl } from "@/lib/pokemon"
import { hasActiveFilters, type Filters } from "@/lib/filters"
import type { NamedAPIResource, SpeciesGroup } from "@/types/pokemon"

// Data daftar (type, generation, dll.) hampir tidak pernah berubah: cukup sekali per sesi
const forever = { staleTime: Infinity, gcTime: Infinity } as const

const idsFromSpecies = (group: SpeciesGroup) =>
  new Set(group.pokemon_species.map((s) => getIdFromUrl(s.url)))

/**
 * Gabungan search nama + filter (type, generation, habitat, color) + sort.
 * Semua filter digabung dengan AND lewat irisan id Pokémon.
 * Tidak aktif (dan tidak fetch apa pun) jika tidak ada search maupun filter.
 */
export const usePokemonFilter = (query: string, filters: Filters) => {
  const isActive = query.length > 0 || hasActiveFilters(filters)

  const allNames = useQuery({
    queryKey: ["pokemon", "all-names"],
    queryFn: getAllPokemonNames,
    enabled: isActive,
    ...forever,
  })

  const typeQueries = useQueries({
    queries: filters.types.map((type) => ({
      queryKey: ["type", type],
      queryFn: () => getType(type),
      ...forever,
    })),
  })

  const generation = useQuery({
    queryKey: ["generation", filters.gen],
    queryFn: () => getGeneration(filters.gen!),
    enabled: filters.gen !== null,
    ...forever,
  })

  const habitat = useQuery({
    queryKey: ["habitat", filters.habitat],
    queryFn: () => getHabitat(filters.habitat!),
    enabled: filters.habitat !== null,
    ...forever,
  })

  const color = useQuery({
    queryKey: ["color", filters.color],
    queryFn: () => getColor(filters.color!),
    enabled: filters.color !== null,
    ...forever,
  })

  // Hanya query yang memang dipakai yang dihitung untuk status loading/error
  const used = [
    allNames,
    ...typeQueries,
    ...(filters.gen !== null ? [generation] : []),
    ...(filters.habitat !== null ? [habitat] : []),
    ...(filters.color !== null ? [color] : []),
  ]
  const isLoading = isActive && used.some((q) => q.isPending && !q.isError)
  const isError = isActive && used.some((q) => q.isError)

  // Array dari useQueries berganti identitas tiap render, jadi pakai waktu update datanya
  // sebagai penanda perubahan untuk useMemo
  const typeData = typeQueries.map((q) => q.data)
  const typeDataKey = typeQueries.map((q) => q.dataUpdatedAt).join(",")

  const results = useMemo((): NamedAPIResource[] => {
    if (!isActive || isLoading || isError || !allNames.data) return []

    const idSets: Set<number>[] = []
    typeData.forEach((t) => {
      if (t) idSets.push(new Set(t.pokemon.map((p) => getIdFromUrl(p.pokemon.url))))
    })
    if (filters.gen !== null && generation.data) idSets.push(idsFromSpecies(generation.data))
    if (filters.habitat !== null && habitat.data) idSets.push(idsFromSpecies(habitat.data))
    if (filters.color !== null && color.data) idSets.push(idsFromSpecies(color.data))

    const list = allNames.data.results.filter((p) => {
      if (query && !p.name.includes(query)) return false
      const id = getIdFromUrl(p.url)
      return idSets.every((set) => set.has(id))
    })

    const byId = (a: NamedAPIResource, b: NamedAPIResource) =>
      getIdFromUrl(a.url) - getIdFromUrl(b.url)
    const byName = (a: NamedAPIResource, b: NamedAPIResource) => a.name.localeCompare(b.name)

    switch (filters.sort) {
      case "id-desc":
        return list.sort((a, b) => byId(b, a))
      case "name-asc":
        return list.sort(byName)
      case "name-desc":
        return list.sort((a, b) => byName(b, a))
      default:
        return list.sort(byId)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- typeData diwakili typeDataKey
  }, [
    isActive,
    isLoading,
    isError,
    allNames.data,
    query,
    filters.sort,
    filters.gen,
    filters.habitat,
    filters.color,
    generation.data,
    habitat.data,
    color.data,
    typeDataKey,
  ])

  // Ulangi hanya request yang gagal
  const retry = () => {
    used.forEach((q) => {
      if (q.isError) q.refetch()
    })
  }

  return { results, isLoading, isError, isActive, retry }
}
