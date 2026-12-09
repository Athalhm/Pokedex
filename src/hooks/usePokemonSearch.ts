import { useMemo } from "react"
import { useQuery } from "@tanstack/react-query"
import { getAllPokemonNames } from "@/api/pokemon"

const MAX_RESULTS = 24

export const usePokemonSearch = (query: string) => {
  const isSearching = query.length > 0

  const { data, isPending, isError } = useQuery({
    queryKey: ["pokemon", "all-names"],
    queryFn: getAllPokemonNames,
    enabled: isSearching,
    staleTime: Infinity,
    gcTime: Infinity,
  })

  const results = useMemo(() => {
    if (!isSearching || !data) return []
    return data.results.filter((p) => p.name.includes(query)).slice(0, MAX_RESULTS)
  }, [data, query, isSearching])

  return {
    results,
    isLoading: isSearching && isPending,
    isError: isSearching && isError,
  }
}
