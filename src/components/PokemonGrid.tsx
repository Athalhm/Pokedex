import PokemonCard from "@/components/PokemonCard";
import type { NamedAPIResource} from "@/types/pokemon";

interface PokemonGridProps {
  pokemons: NamedAPIResource[]
}

export default function PokemonGrid({ pokemons }: PokemonGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
      {pokemons.map((pokemon) => (
        <PokemonCard key={pokemon.name} pokemon={pokemon} />
      ))}
    </div>
  )
}