import { SlidersHorizontal, X } from "lucide-react"
import { useSearchParams } from "react-router"
import { Button } from "@/components/ui/button"
import { TYPE_COLORS } from "@/components/TypeBadge"
import { formatName } from "@/lib/pokemon"
import {
  COLORS,
  DEFAULT_SORT,
  GENERATIONS,
  HABITATS,
  MAX_TYPES,
  SORT_OPTIONS,
  countActiveFilters,
  parseFilters,
} from "@/lib/filters"

const selectClass =
  "h-8 rounded-lg border border-input bg-transparent px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30 [&>option]:bg-background [&>option]:text-foreground"

const TYPES = Object.keys(TYPE_COLORS)

// Ubah satu param di URL tanpa menghapus param lain (q, filter lain)
const useSetParam = () => {
  const [, setSearchParams] = useSearchParams()
  return (key: string, value: string | null) =>
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true },
    )
}

export function SortSelect() {
  const [searchParams] = useSearchParams()
  const { sort } = parseFilters(searchParams)
  const setParam = useSetParam()

  return (
    <select
      aria-label="Sort Pokémon"
      className={selectClass}
      value={sort}
      onChange={(e) => setParam("sort", e.target.value === DEFAULT_SORT ? null : e.target.value)}
    >
      {SORT_OPTIONS.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  )
}

interface FilterToggleProps {
  open: boolean
  onToggle: () => void
}

export function FilterToggle({ open, onToggle }: FilterToggleProps) {
  const [searchParams] = useSearchParams()
  const count = countActiveFilters(parseFilters(searchParams))

  return (
    <Button variant={open ? "secondary" : "outline"} onClick={onToggle} aria-expanded={open}>
      <SlidersHorizontal />
      Filters
      {count > 0 && (
        <span className="rounded-full bg-primary px-1.5 text-xs text-primary-foreground">{count}</span>
      )}
    </Button>
  )
}

export default function FilterPanel() {
  const [searchParams, setSearchParams] = useSearchParams()
  const filters = parseFilters(searchParams)
  const setParam = useSetParam()
  const typeLimitReached = filters.types.length >= MAX_TYPES

  const toggleType = (type: string) => {
    const next = filters.types.includes(type)
      ? filters.types.filter((t) => t !== type)
      : [...filters.types, type]
    setParam("type", next.length ? next.join(",") : null)
  }

  // Hapus semua filter, tapi search dan sort tetap
  const clearFilters = () =>
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        ;["type", "gen", "habitat", "color"].forEach((k) => next.delete(k))
        return next
      },
      { replace: true },
    )

  return (
    <div className="space-y-4 rounded-xl border bg-card p-4">
      <div className="space-y-2">
        <p className="text-sm font-semibold">
          Type <span className="font-normal text-muted-foreground">(max {MAX_TYPES})</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {TYPES.map((type) => {
            const selected = filters.types.includes(type)
            const disabled = !selected && typeLimitReached
            return (
              <button
                key={type}
                type="button"
                onClick={() => toggleType(type)}
                disabled={disabled}
                aria-pressed={selected}
                className={`rounded-full px-3 py-1 text-xs font-medium text-white transition ${
                  selected ? "ring-2 ring-foreground ring-offset-2 ring-offset-card" : "opacity-80 hover:opacity-100"
                } disabled:cursor-not-allowed disabled:opacity-30`}
                style={{ backgroundColor: TYPE_COLORS[type] }}
              >
                {formatName(type)}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-end gap-4">
        <label className="space-y-1 text-sm">
          <span className="block font-semibold">Generation</span>
          <select
            className={selectClass}
            value={filters.gen ?? ""}
            onChange={(e) => setParam("gen", e.target.value || null)}
          >
            <option value="">All generations</option>
            {GENERATIONS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1 text-sm">
          <span className="block font-semibold">Habitat</span>
          <select
            className={selectClass}
            value={filters.habitat ?? ""}
            onChange={(e) => setParam("habitat", e.target.value || null)}
          >
            <option value="">All habitats</option>
            {HABITATS.map((h) => (
              <option key={h} value={h}>
                {formatName(h)}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1 text-sm">
          <span className="block font-semibold">Color</span>
          <select
            className={selectClass}
            value={filters.color ?? ""}
            onChange={(e) => setParam("color", e.target.value || null)}
          >
            <option value="">All colors</option>
            {COLORS.map((c) => (
              <option key={c} value={c}>
                {formatName(c)}
              </option>
            ))}
          </select>
        </label>

        {countActiveFilters(filters) > 0 && (
          <Button variant="ghost" onClick={clearFilters}>
            <X />
            Clear filters
          </Button>
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        Habitat data is only available for Generation I–III Pokémon.
      </p>
    </div>
  )
}
