import { Routes, Route } from "react-router"
import HomePage from "@/pages/HomePage"
import PokemonDetailPage from "@/pages/PokemonDetailPage"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/pokemon/:id" element={<PokemonDetailPage/>} />
    </Routes>
  )
}