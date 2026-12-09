import { Badge } from "@/components/ui/badge";
import { formatName } from "@/lib/pokemon";

export const TYPE_COLORS: Record<string, string> = {
  normal: "#aab09f",
	fire: "#ea7a3c",
	water: "#539ae2",
	electric: "#e5c531",
	grass: "#71c558",
	ice: "#70cbd4",
	fighting: "#cb5f48",
	poison: "#b468b7",
	ground: "#cc9f4f",
	flying: "#7da6de",
	psychic: "#e5709b",
	bug: "#94bc4a",
	rock: "#b2a061",
	dragon: "#6a7baf",
	dark: "#736c75",
	steel: "#89a1b0",
	fairy: "#e397d1",
	ghost: "#846ab6"
}

interface TypeBadgeProps {
	type: string
}

export default function TypeBadge({ type }: TypeBadgeProps) {
	const color = TYPE_COLORS[type] ?? "#6b7280"
	return <Badge className="text-white" style={{ backgroundColor: color }}>
		{formatName(type)}
	</Badge>
}