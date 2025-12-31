"use client"

import { ZoomIn } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { Trend } from "@/data/trends-data"

interface TrendCardProps {
  trend: Trend
  onImageClick: (imageUrl: string) => void
}

export function TrendCard({ trend, onImageClick }: TrendCardProps) {
  return (
    <Card
      className="overflow-hidden hover:shadow-xl transition-all cursor-pointer group"
      onClick={() => onImageClick(trend.image)}
    >
      <div className="relative h-80 overflow-hidden">
        <img
          src={trend.image || "/placeholder.svg"}
          alt={trend.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
          <ZoomIn className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
      <CardContent className="p-6">
        <h3 className="text-2xl font-bold mb-2">{trend.title}</h3>
        <p className="font-mono text-sm text-muted-foreground leading-relaxed text-pretty">{trend.description}</p>
      </CardContent>
    </Card>
  )
}

