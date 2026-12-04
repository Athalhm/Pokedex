export const getIdFromUrl = (url: string): number => {
  const parts = url.split("/")
  return Number(parts[parts.length - 2])
}

export const formatName = (name: string): string => {
  const words = name.split("-")
  const capitalized = words.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  return capitalized.join(" ")
}

export const formatNumber = (id: number): string => {
  const padded = String(id).padStart(3, "0")
  return `#${padded}`
}