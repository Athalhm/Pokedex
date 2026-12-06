import { useEffect, useState } from "react";

export const useInView = (rootMargin: string = "200px") => {
  const [node, setNode] = useState<HTMLElement | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin }
    )
    observer.observe(node)

    return () => observer.disconnect()
  },[node, rootMargin])

  return { ref: setNode, inView }
}