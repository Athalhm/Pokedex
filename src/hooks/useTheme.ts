import { useEffect, useState } from "react"

type Theme = "light" | "dark"

const STORAGE_KEY = "theme"
const systemQuery = window.matchMedia("(prefers-color-scheme: dark)")

const getSavedTheme = (): Theme | null => {
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved === "light" || saved === "dark" ? saved : null
}

const getSystemTheme = (): Theme => (systemQuery.matches ? "dark" : "light")

/**
 * Tema aplikasi. Jika user belum pernah memilih, ikut tema sistem/OS
 * (dan ikut berubah saat setting OS berubah). Pilihan user disimpan di localStorage.
 */
export function useTheme() {
  const [saved, setSaved] = useState<Theme | null>(getSavedTheme)
  const [system, setSystem] = useState<Theme>(getSystemTheme)
  const theme = saved ?? system

  useEffect(() => {
    const onChange = () => setSystem(getSystemTheme())
    systemQuery.addEventListener("change", onChange)
    return () => systemQuery.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [theme])

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark"
    localStorage.setItem(STORAGE_KEY, next)
    setSaved(next)
  }

  return { theme, toggleTheme }
}
