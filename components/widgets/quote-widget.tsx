"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Quote } from "lucide-react"
import { useState, useEffect } from "react"
import { quotes } from "@/data/widgets-data"

export function QuoteWidget() {
  const [quote, setQuote] = useState(quotes[0])

  useEffect(() => {
    const today = new Date().toDateString()
    const savedDate = localStorage.getItem("quoteDate")
    const savedIndex = localStorage.getItem("quoteIndex")

    if (savedDate === today && savedIndex) {
      setQuote(quotes[Number.parseInt(savedIndex)])
    } else {
      const randomIndex = Math.floor(Math.random() * quotes.length)
      setQuote(quotes[randomIndex])
      localStorage.setItem("quoteDate", today)
      localStorage.setItem("quoteIndex", randomIndex.toString())
    }
  }, [])

  return (
    <Card className="bg-primary text-primary-foreground">
      <CardHeader>
        <CardTitle className="font-mono text-sm tracking-wider uppercase flex items-center gap-2">
          <Quote className="w-4 h-4" />
          Цитата дня
        </CardTitle>
      </CardHeader>
      <CardContent>
        <blockquote className="space-y-2">
          <p className="text-lg italic leading-relaxed text-pretty">"{quote.text}"</p>
          <footer className="font-mono text-sm opacity-90">— {quote.author}</footer>
        </blockquote>
      </CardContent>
    </Card>
  )
}

