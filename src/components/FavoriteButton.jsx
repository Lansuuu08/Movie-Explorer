import { useEffect, useState } from "react"

export default function FavoriteButton({ movie }) {
  const [fav, setFav] = useState(false)

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || []
    setFav(stored.some(m => m.id === movie.id))
  }, [movie.id])

  const toggle = () => {
    let stored = JSON.parse(localStorage.getItem("favorites")) || []

    if (fav) {
      stored = stored.filter(m => m.id !== movie.id)
    } else {
      stored.push(movie)
    }

    localStorage.setItem("favorites", JSON.stringify(stored))
    setFav(!fav)
  }

  return (
    <button
      onClick={toggle}
      className={`absolute top-3 right-3 text-xl transition ${
        fav ? "text-red-500 scale-110" : "text-white/70"
      }`}
    >
      ♥
    </button>
  )
}
