import { useQuery } from "@tanstack/react-query"
import { getPokemonDetail } from "@/api/pokemon"

export const usePokemonDetail = (idOrName: string | number | undefined) => {
  const key = String(idOrName).toLowerCase()

  return useQuery({
    queryKey: [String, key],
    queryFn: () => getPokemonDetail(idOrName!),
    enabled: true,
	})
}