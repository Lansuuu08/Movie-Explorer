export default function TrailerModal({ videoKey, onClose }) {
  if (!videoKey) return null

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <div className="relative w-[90%] max-w-3xl">
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white text-xl"
        >
          ✕
        </button>

        <iframe
          className="w-full h-[400px] rounded-xl"
          src={`https://www.youtube.com/embed/${videoKey}`}
          allowFullScreen
        />
      </div>
    </div>
  )
}
