import { useEffect, useLayoutEffect, useRef } from "react"
import { useLocation } from "react-router"

const PREFIX = "home-scroll:"

// Hapus semua posisi scroll home (dan jumlah hasil filter yang tampil) — dipakai tombol logo
export const clearHomeScroll = () => {
  Object.keys(sessionStorage)
    .filter((key) => key.startsWith(PREFIX) || key.startsWith("home-count:"))
    .forEach((key) => sessionStorage.removeItem(key))
}

/**
 * Simpan posisi scroll halaman home di sessionStorage dan pulihkan saat kembali.
 * Posisi disimpan per query string, jadi list biasa dan tiap hasil search punya posisinya sendiri.
 * `ready` harus true saat konten sudah dirender, supaya tinggi halaman sudah cukup untuk di-scroll.
 */
export function useHomeScrollRestoration(ready: boolean) {
  const location = useLocation()
  const key = PREFIX + location.search
  const restored = useRef(false)

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual"
  }, [])

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        // Saat pindah ke halaman detail, browser bisa memicu scroll karena halaman memendek.
        // Abaikan supaya posisi terakhir di home tidak tertimpa.
        if (window.location.pathname !== "/") return
        sessionStorage.setItem(key, String(window.scrollY))
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
    }
  }, [key])

  useLayoutEffect(() => {
    if (!ready || restored.current) return
    restored.current = true
    const saved = Number(sessionStorage.getItem(key) ?? 0)
    window.scrollTo(0, saved)
  }, [ready, key])
}
