import { useEffect } from "react"
import { useInView } from "@/hooks/useInView"
import { usePokemonList } from "@/hooks/usePokemonList"
import PokemonGrid from "@/components/PokemonGrid"
import PokemonCardSkeleton from "@/components/PokemonCardSkeleton"

export default function HomePage() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isPending,
    isError,
  } = usePokemonList()

  const { ref, inView } = useInView()

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage){
      fetchNextPage()
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage])

  if (isPending) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 p-8">
        <h1 className="text-2xl font-bold">Pokédex</h1>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 20 }, (_, i) => (
            <PokemonCardSkeleton key={i} />
          ))}
        </div>
      </div>
    )
  }

  if (isError) return <p className="p-8">Gagal memuat data Pokémon</p>

  const pokemon = data.pages.flatMap((page) => page.results)

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-8">
      <h1 className="text-2xl font-bold">Pokédex</h1>
      <PokemonGrid pokemons={pokemon} />
      {hasNextPage && <div ref={ref} className="h-10"/>}
      {isFetchingNextPage && <p className="text-center text-sm">Memuat Pokémon lainnya...</p>}
    </div>
  )
}