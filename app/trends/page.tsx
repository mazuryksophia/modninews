"use client"

import { useState } from "react"
import { TrendCard } from "@/components/trends/trend-card"
import { ImageModal } from "@/components/modals/image-modal"
import { YouTubeVideo } from "@/components/trends/youtube-video"
import { trends } from "@/data/trends-data"

export default function TrendsPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-5xl font-bold mb-4 text-balance">Модні тренди 2025</h1>
      <p className="text-lg font-mono text-muted-foreground mb-12 text-pretty max-w-3xl">
        Відкрийте для себе найактуальніші напрямки у світі моди. Натисніть на зображення для збільшення.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {trends.map((trend) => (
          <TrendCard key={trend.id} trend={trend} onImageClick={setSelectedImage} />
        ))}
      </div>

      <YouTubeVideo videoId="UJEye650QaQ" title="Модні тренди 2025" className="mb-12" />

      <ImageModal imageUrl={selectedImage} alt="Збільшене зображення" onClose={() => setSelectedImage(null)} />
    </div>
  )
}
