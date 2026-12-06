import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export default function PokemonCardSkeleton() {
  return (
		<Card>
			<CardContent className="space-y-2 p-4">
				<Skeleton className="aspect-square w-full" />
				<Skeleton className="h-4 w-1/4" />
				<Skeleton className="h-5 w-1/2" />
				<div className="flex gap-2">
					<Skeleton className="h-5 w-14 rounded-full" />
					<Skeleton className="h-5 w-14 rounded-full" />
				</div>
			</CardContent>
		</Card>
  )
}