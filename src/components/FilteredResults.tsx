import { useEffect, useState } from "react"
import { useLocation } from "react-router"
import { useInView } from "@/hooks/useInView"
import PokemonGrid from "@/components/PokemonGrid"
import type { NamedAPIResource } from "@/types/pokemon"

const PAGE_SIZE = 24
const STORAGE_PREFIX = "home-count:"

interface FilteredResultsProps {
  results: NamedAPIResource[]
}

/**
 * Tampilkan hasil search/filter secara bertahap (24 per langkah) saat di-scroll.
 * Jumlah yang sudah tampil disimpan per URL, supaya saat kembali dari halaman detail
 * kartu yang sama sudah ada dan posisi scroll bisa dipulihkan.
 * Render dengan key={location.search} agar jumlahnya reset saat filter berubah.
 */
export default function FilteredResults({ results }: FilteredResultsProps) {
  const location = useLocation()
  const storageKey = STORAGE_PREFIX + location.search
  const [visible, setVisible] = useState(
    () => Number(sessionStorage.getItem(storageKey)) || PAGE_SIZE,
  )
  const { ref, inView } = useInView()
  const hasMore = visible < results.length

  // Tambah 24 kartu selama sentinel terlihat. Jeda singkat memberi waktu
  // IntersectionObserver memperbarui inView setelah kartu baru dirender.
  useEffect(() => {
    if (!inView || !hasMore) return
    const timer = setTimeout(() => setVisible((v) => v + PAGE_SIZE), 150)
    return () => clearTimeout(timer)
  }, [inView, hasMore, visible])

  useEffect(() => {
    sessionStorage.setItem(storageKey, String(visible))
  }, [storageKey, visible])

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        {results.length} Pokémon found
      </p>
      <PokemonGrid pokemons={results.slice(0, visible)} />
      {hasMore && <div ref={ref} className="h-10" />}
    </div>
  )
}
