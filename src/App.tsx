import { Routes, Route } from "react-router"
import Layout from "@/components/Layout"
import HomePage from "@/pages/HomePage"
import PokemonDetailPage from "@/pages/PokemonDetailPage"
import NotFoundPage from "@/pages/NotFoundPage"

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/pokemon/:id" element={<PokemonDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
