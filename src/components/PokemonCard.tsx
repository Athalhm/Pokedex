import { Link, useLocation } from "react-router"
import { Card, CardContent } from "@/components/ui/card"
import type { NamedAPIResource } from "@/types/pokemon"
import { usePokemonDetail } from "@/hooks/usePokemonDetail"
import { getIdFromUrl, formatName, formatNumber } from "@/lib/pokemon"
import PokemonCardSkeleton from "@/components/PokemonCardSkeleton"
import TypeBadge from "@/components/TypeBadge"

interface PokemonCardProps {
	pokemon: NamedAPIResource
}

export default function PokemonCard({ pokemon }: PokemonCardProps) {
	const location = useLocation()
	const id = getIdFromUrl(pokemon.url)
	const { data, isPending, isError } = usePokemonDetail(id)

	if (isPending) return <PokemonCardSkeleton />
	if (isError) {
		return (
			<Card>
				<CardContent className="p-4">Failed to load {pokemon.name}</CardContent>
			</Card>
		)
	}

	const image = data.sprites.other?.["official-artwork"]?.front_default ?? data.sprites.front_default

	return (
		<Link to={`/pokemon/${id}`} state={{ from: location.pathname + location.search }}>
			<Card className="transition duration-200 ease-out hover:-translate-y-1 hover:scale-105 hover:shadow-xl motion-reduce:transform-none">
				<CardContent className="space-y-2 p-4">
					{image ? (
						<img 
							src={image}
							alt={pokemon.name}
							loading="lazy"
							className="aspect-square w-full object-contain"
						/>
					) : (
						<div className="aspect-square w-full bg-muted"/>
					)}
					<p className="text-sm text-muted-foreground">{formatNumber(data.id)}</p>
					<p className="font-semibold">{formatName(data.name)}</p>
					<div className="flex gap-2">
						{data.types.map((t) => (
							<TypeBadge key={t.type.name} type={t.type.name}/>
						))}
					</div>
				</CardContent>
			</Card>
		</Link>
	)
}