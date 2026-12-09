import { Routes, Route } from "react-router"
import HomePage from "@/pages/HomePage"
import PokemonDetailPage from "@/pages/PokemonDetailPage"
import ThemeToggle from "@/components/ThemeToggle"

export default function App() {
  return (
    <>
      <ThemeToggle className="fixed right-4 top-4 z-20" />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pokemon/:id" element={<PokemonDetailPage/>} />
      </Routes>
    </>
  )
}
