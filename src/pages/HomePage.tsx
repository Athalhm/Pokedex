import { useEffect, useState } from "react"
import { Link, useLocation, useSearchParams } from "react-router"
import { clearHomeScroll, useHomeScrollRestoration } from "@/hooks/useHomeScrollRestoration"
import { useInView } from "@/hooks/useInView"
import { usePokemonList } from "@/hooks/usePokemonList"
import { useDebounce } from "@/hooks/useDebounce"
import { usePokemonFilter } from "@/hooks/usePokemonFilter"
import { parseFilters } from "@/lib/filters"
import PokemonGrid from "@/components/PokemonGrid"
import PokemonCardSkeleton from "@/components/PokemonCardSkeleton"
import SearchBar from "@/components/SearchBar"
import FilterPanel, { FilterToggle, SortSelect } from "@/components/FilterPanel"
import FilteredResults from "@/components/FilteredResults"
import ErrorState from "@/components/ErrorState"
import logo from "@/assets/pokedex-logo.png"

const skeletonGrid = (count: number) => (
  <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
    {Array.from({ length: count }, (_, i) => (
      <PokemonCardSkeleton key={i} />
    ))}
  </div>
)

export default function HomePage() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isPending,
    isError,
    refetch,
  } = usePokemonList()

  const location = useLocation()

  // Search & filter disimpan di URL (?q=&type=&gen=...) supaya tetap ada saat kembali dari detail
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = parseFilters(searchParams)
  const [search, setSearch] = useState(searchParams.get("q") ?? "")
  const debouncedSearch = useDebounce(search, 400)
  // Input dikosongkan → langsung reset tanpa menunggu debounce
  const query = search.trim() === "" ? "" : debouncedSearch.trim().toLowerCase()

  useEffect(() => {
    if ((searchParams.get("q") ?? "") === query) return
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (query) next.set("q", query)
        else next.delete("q")
        return next
      },
      { replace: true },
    )
  }, [query, searchParams, setSearchParams])

  const filtered = usePokemonFilter(query, filters)
  const [panelOpen, setPanelOpen] = useState(false)

  const { ref, inView } = useInView()

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage && !filtered.isActive) {
      fetchNextPage()
    }
  }, [inView, hasNextPage, isFetchingNextPage, filtered.isActive, fetchNextPage])

  useHomeScrollRestoration(!isPending && (!filtered.isActive || !filtered.isLoading))

  // Logo = tombol kembali ke awal: Link ke "/" menghapus search & filter, lalu scroll ke atas
  const handleLogoClick = () => {
    setSearch("")
    setPanelOpen(false)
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

  // Logo, search bar, dan filter menempel di atas saat scroll.
  // -mx-8 px-8 supaya latar header selebar container dan kartu tidak terlihat di sisinya.
  const stickyHeader = (
    <div className="sticky top-0 z-10 -mx-8 space-y-4 border-b bg-background/95 px-8 py-4 backdrop-blur supports-backdrop-filter:bg-background/80">
      {header}
      <div className="flex flex-wrap items-center gap-2">
        <SearchBar value={search} onChange={setSearch} />
        <SortSelect />
        <FilterToggle open={panelOpen} onToggle={() => setPanelOpen((o) => !o)} />
      </div>
      {panelOpen && <FilterPanel />}
    </div>
  )

  if (isPending) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 px-8 pb-8 pt-4">
        {stickyHeader}
        {skeletonGrid(20)}
      </div>
    )
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 px-8 pb-8 pt-4">
        {stickyHeader}
        <ErrorState
          title="Failed to load Pokémon"
          message="Check your internet connection and try again."
          onRetry={() => refetch()}
        />
      </div>
    )
  }

  const pokemon = data.pages.flatMap((page) => page.results)

  const renderFilteredResults = () => {
    if (filtered.isLoading) return skeletonGrid(10)
    if (filtered.isError) {
      return (
        <ErrorState
          title="Failed to load Pokémon"
          message="Some filter data couldn't be loaded."
          onRetry={filtered.retry}
        />
      )
    }
    if (filtered.results.length === 0) {
      return <p className="text-center text-sm text-muted-foreground">No Pokémon found</p>
    }
    return <FilteredResults key={location.search} results={filtered.results} />
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-8 pb-8 pt-4">
      {stickyHeader}
      {filtered.isActive ? renderFilteredResults() : <PokemonGrid pokemons={pokemon} />}
      {hasNextPage && !filtered.isActive && <div ref={ref} className="h-10" />}
      {isFetchingNextPage && <p className="text-center text-sm">Loading more Pokémon...</p>}
    </div>
  )
}
