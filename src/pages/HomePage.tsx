import { useEffect, useState } from "react"
import { Link, useSearchParams } from "react-router"
import { clearHomeScroll, useHomeScrollRestoration } from "@/hooks/useHomeScrollRestoration"
import { useInView } from "@/hooks/useInView"
import { usePokemonList } from "@/hooks/usePokemonList"
import { useDebounce } from "@/hooks/useDebounce"
import { usePokemonSearch } from "@/hooks/usePokemonSearch"
import PokemonGrid from "@/components/PokemonGrid"
import PokemonCardSkeleton from "@/components/PokemonCardSkeleton"
import SearchBar from "@/components/SearchBar"
import logo from "@/assets/pokedex-logo.png"

export default function HomePage() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isPending,
    isError,
  } = usePokemonList()

  // Search disimpan di URL (?q=) supaya tetap ada saat kembali dari halaman detail
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState(searchParams.get("q") ?? "")
  const debouncedSearch = useDebounce(search, 400)
  // Input dikosongkan → langsung reset tanpa menunggu debounce
  const query = search.trim() === "" ? "" : debouncedSearch.trim().toLowerCase()
  const isSearching = query.length > 0

  useEffect(() => {
    if ((searchParams.get("q") ?? "") === query) return
    setSearchParams(query ? { q: query } : {}, { replace: true })
  }, [query, searchParams, setSearchParams])
  const { results, isLoading: searchLoading, isError: searchError } = usePokemonSearch(query)

  const { ref, inView } = useInView()

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage && !isSearching) {
      fetchNextPage()
    }
  }, [inView, hasNextPage, isFetchingNextPage, isSearching, fetchNextPage])

  useHomeScrollRestoration(!isPending && (!isSearching || !searchLoading))

  // Logo = tombol kembali ke awal: kosongkan search dan scroll ke atas
  const handleLogoClick = () => {
    setSearch("")
    clearHomeScroll()
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const header = (
    <h1>
      <Link to="/" onClick={handleLogoClick} aria-label="Pokédex, back to top" className="inline-block">
        <img src={logo} alt="Pokédex" className="h-16 w-auto md:h-20" />
      </Link>
    </h1>
  )

  // Logo + search bar menempel di atas saat scroll.
  // -mx-8 px-8 supaya latar header selebar container dan kartu tidak terlihat di sisinya.
  const stickyHeader = (
    <div className="sticky top-0 z-10 -mx-8 space-y-4 border-b bg-background/95 px-8 py-4 backdrop-blur supports-backdrop-filter:bg-background/80">
      {header}
      <SearchBar value={search} onChange={setSearch} />
    </div>
  )

  if (isPending) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 px-8 pb-8 pt-4">
        {stickyHeader}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 20 }, (_, i) => (
            <PokemonCardSkeleton key={i} />
          ))}
        </div>
      </div>
    )
  }

  if (isError) return <p className="p-8">Failed to load Pokémon data</p>

  const pokemon = data.pages.flatMap((page) => page.results)

  const renderSearchResults = () => {
    if (searchLoading) {
      return (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 10 }, (_, i) => (
            <PokemonCardSkeleton key={i} />
          ))}
        </div>
      )
    }
    if (searchError) {
      return <p className="text-center text-sm">Failed to search Pokémon</p>
    }
    if (results.length === 0) {
      return <p className="text-center text-sm text-muted-foreground">No Pokémon found</p>
    }
    return <PokemonGrid pokemons={results} />
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-8 pb-8 pt-4">
      {stickyHeader}
      {isSearching ? renderSearchResults() : <PokemonGrid pokemons={pokemon} />}
      {hasNextPage && !isSearching && <div ref={ref} className="h-10" />}
      {isFetchingNextPage && <p className="text-center text-sm">Loading more Pokémon...</p>}
    </div>
  )
}
