import { useQuery } from "@tanstack/react-query"
import { getEvolutionChain, getPokemonSpecies } from "@/api/pokemon"

export const usePokemonSpecies = (id: number | undefined) => {
  return useQuery({
    queryKey: ["pokemon-species", id],
    queryFn: () => getPokemonSpecies(id!),
    enabled: id !== undefined,
    staleTime: Infinity,
    retry: false,
  })
}

export const useEvolutionChain = (url: string | undefined) => {
  return useQuery({
    queryKey: ["evolution-chain", url],
    queryFn: () => getEvolutionChain(url!),
    enabled: !!url,
    staleTime: Infinity,
    retry: false,
  })
}
