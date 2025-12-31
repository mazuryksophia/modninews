"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Cloud, CloudRain, Sun, CloudSun, Loader2 } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface WeatherData {
  city: string
  temp: number
  condition: string
  icon: LucideIcon
}

const getWeatherIcon = (condition: string): LucideIcon => {
  const lowerCondition = condition.toLowerCase()
  if (lowerCondition.includes("rain") || lowerCondition.includes("дощ")) return CloudRain
  if (lowerCondition.includes("sun") || lowerCondition.includes("сон")) return Sun
  if (lowerCondition.includes("cloud") || lowerCondition.includes("хмар")) return CloudSun
  return Cloud
}

export function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const response = await fetch("/api/weather")
        
        if (!response.ok) {
          throw new Error("Не вдалося отримати дані про погоду")
        }

        const data = await response.json()
        
        const weatherData: WeatherData = {
          city: data.city,
          temp: data.temp,
          condition: data.condition,
          icon: getWeatherIcon(data.condition),
        }

        setWeather(weatherData)
      } catch (err) {
        console.error("Weather fetch error:", err)
        setError("Помилка завантаження")
        // На випадок неуспішного запиту
        setWeather({
          city: "Львів",
          temp: 0,
          condition: "Немає даних",
          icon: Cloud,
        })
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
    
    const interval = setInterval(fetchWeather, 10 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-mono text-sm tracking-wider uppercase">Погода</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!weather) return null

  const Icon = weather.icon

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-mono text-sm tracking-wider uppercase">Погода</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-3xl font-bold">{weather.temp}°C</p>
            <p className="text-sm font-mono text-muted-foreground">{weather.city}</p>
            <p className="text-sm font-mono">{weather.condition}</p>
            {error && <p className="text-xs font-mono text-destructive mt-1">{error}</p>}
          </div>
          <Icon className="w-16 h-16 text-primary" />
        </div>
      </CardContent>
    </Card>
  )
}
