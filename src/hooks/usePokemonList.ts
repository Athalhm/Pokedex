import { useInfiniteQuery } from "@tanstack/react-query";
import { getPokemonList } from "@/api/pokemon";

const PAGE_SIZE = 20

export const usePokemonList = () => {
	return useInfiniteQuery ({
  	queryKey: ["pokemon-list"],
    queryFn: ({ pageParam }) => getPokemonList(pageParam, PAGE_SIZE),
		initialPageParam: 0,
  	getNextPageParam: (lastPage, _allPages, lastPageParam) => {
    	return lastPage.next ? lastPageParam + PAGE_SIZE : undefined
    },
  })
}