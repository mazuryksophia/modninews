"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

interface CurrencyRate {
  currency: string
  rate: number
}

export function CurrencyWidget() {
  const [rates, setRates] = useState<CurrencyRate[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCurrencyRates = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch("/api/currency")
        
        if (!response.ok) {
          throw new Error("Не вдалося отримати курс валют")
        }

        const data = await response.json()
        
        const currencyRates: CurrencyRate[] = [
          {
            currency: "USD",
            rate: data.rates.USD,
          },
          {
            currency: "EUR",
            rate: data.rates.EUR,
          },
          {
            currency: "GBP",
            rate: data.rates.GBP,
          },
        ]

        setRates(currencyRates)
      } catch (err) {
        console.error("Currency fetch error:", err)
        setError("Помилка завантаження")
        // На випадок неуспішного запиту
        setRates([
          { currency: "USD", rate: 41.25 },
          { currency: "EUR", rate: 44.8 },
          { currency: "GBP", rate: 52.1 },
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchCurrencyRates()
    
    const interval = setInterval(fetchCurrencyRates, 60 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-mono text-sm tracking-wider uppercase">Курс валют</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-mono text-sm tracking-wider uppercase">Курс валют</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {rates.map((rate) => (
            <div key={rate.currency} className="flex items-center justify-between">
              <span className="font-mono font-bold">{rate.currency}</span>
              <span className="font-mono">{rate.rate.toFixed(2)}</span>
            </div>
          ))}
        </div>
        {error && <p className="text-xs font-mono text-destructive mt-2">{error}</p>}
        <p className="text-xs font-mono text-muted-foreground mt-4">Курс НБУ на сьогодні</p>
      </CardContent>
    </Card>
  )
}
