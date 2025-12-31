import { NextResponse } from "next/server"

export async function GET() {
  try {
    const response = await fetch("https://api.exchangerate-api.com/v4/latest/UAH", {
      next: { revalidate: 3600 }, 
    })

    if (!response.ok) {
      throw new Error("Failed to fetch currency rates")
    }

    const data = await response.json()

    const rates = {
      USD: 1 / data.rates.USD,
      EUR: 1 / data.rates.EUR,
      GBP: 1 / data.rates.GBP,
    }

    return NextResponse.json({
      rates,
      base: "UAH",
      date: data.date,
    })
  } catch (error) {
    console.error("Currency API error:", error)
    return NextResponse.json(
      { error: "Failed to fetch currency rates" },
      { status: 500 }
    )
  }
}

