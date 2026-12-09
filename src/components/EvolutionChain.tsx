import { Fragment } from "react"
import { Link } from "react-router"
import { Card, CardContent } from "@/components/ui/card"
import type { NamedAPIResource } from "@/types/pokemon"
import { formatName, formatNumber, getArtworkUrl, getIdFromUrl } from "@/lib/pokemon"

interface EvolutionChainProps {
  stages: NamedAPIResource[][]
  currentId: number
  from?: string
}

export default function EvolutionChain({ stages, currentId, from }: EvolutionChainProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {stages.map((stage, i) => (
        <Fragment key={i}>
          {i > 0 && <span className="text-2xl text-muted-foreground">→</span>}
          <div className="flex flex-col gap-3">
            {stage.map((species) => {
              const id = getIdFromUrl(species.url)
              const isCurrent = id === currentId
              return (
                <Link key={species.name} to={`/pokemon/${id}`} state={{ from }}>
                  <Card
                    className={`w-36 transition hover:shadow-md ${isCurrent ? "ring-2 ring-primary" : ""}`}
                  >
                    <CardContent className="space-y-1 p-3 text-center">
                      <img
                        src={getArtworkUrl(id)}
                        alt={formatName(species.name)}
                        loading="lazy"
                        className="aspect-square w-full object-contain"
                      />
                      <p className="text-xs text-muted-foreground">{formatNumber(id)}</p>
                      <p className="text-sm font-semibold">{formatName(species.name)}</p>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </Fragment>
      ))}
    </div>
  )
}
