"use client"

import { useEffect } from "react"

interface ImageModalProps {
  imageUrl: string | null
  alt: string
  onClose: () => void
}

export function ImageModal({ imageUrl, alt, onClose }: ImageModalProps) {
  useEffect(() => {
    if (imageUrl) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [imageUrl])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }

    if (imageUrl) {
      document.addEventListener("keydown", handleEscape)
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
    }
  }, [imageUrl, onClose])

  if (!imageUrl) return null

  return (
    <div
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-in fade-in"
      onClick={onClose}
    >
      <img src={imageUrl || "/placeholder.svg"} alt={alt} className="max-w-full max-h-full object-contain" />
      <button
        className="absolute top-4 right-4 text-white text-4xl hover:text-gray-300 transition-colors"
        onClick={onClose}
        aria-label="Закрити"
      >
        ×
      </button>
    </div>
  )
}

