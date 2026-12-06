import { useParams } from "react-router"

export default function PokemonDetailPage() {
  const { id } = useParams()
  return <p>Detail Pokémon: {id}</p>
}