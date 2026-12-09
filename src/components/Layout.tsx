import { Outlet } from "react-router"
import ThemeToggle from "@/components/ThemeToggle"

// Kerangka bersama semua halaman: tombol tema, konten halaman, dan footer
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <ThemeToggle className="fixed right-4 top-4 z-20" />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t py-6 text-center text-xs text-muted-foreground">
        Data from{" "}
        <a
          href="https://pokeapi.co"
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-foreground"
        >
          PokéAPI
        </a>
      </footer>
    </div>
  )
}
