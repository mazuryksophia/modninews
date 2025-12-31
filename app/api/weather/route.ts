import { NextResponse } from "next/server"

export async function GET() {
  try {
    const response = await fetch("https://wttr.in/Lviv,Ukraine?format=j1&lang=uk", {
      next: { revalidate: 600 },
    })

    if (!response.ok) {
      throw new Error("Failed to fetch weather data")
    }

    const data = await response.json()
    const current = data.current_condition[0]

    return NextResponse.json({
      city: "Львів",
      temp: Number.parseInt(current.temp_C),
      condition: current.lang_uk?.[0]?.value || current.weatherDesc[0]?.value || "Хмарно",
      weatherCode: current.weatherCode,
    })
  } catch (error) {
    console.error("Weather API error:", error)
    return NextResponse.json(
      { error: "Failed to fetch weather data" },
      { status: 500 }
    )
  }
}

