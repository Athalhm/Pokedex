import { Button } from "@/components/ui/button"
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

  if (isPending) {
    return (
      <div className="mx-auto max-w-6xi space-y-6 p-8">
        <h1 className="text-2xi font-bold">Pokedex</h1>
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
    <div className="mx-auto max-w-6xi space-y-6 p-8">
      <h1 className="text-2xi font-bold">Pokedex</h1>
      <PokemonGrid pokemons={pokemon} />
      {hasNextPage && (
        <div className="flex justify-center">
          <Button onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
            {isFetchingNextPage ? "Memuat..." : "Load more"}
          </Button>
        </div>
      )}
    </div>
  )
}