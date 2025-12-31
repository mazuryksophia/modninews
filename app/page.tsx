import { HeroSlider } from "@/components/hero/hero-slider"
import { FeaturedNews } from "@/components/news/featured-news"
import { WeatherWidget } from "@/components/widgets/weather-widget"
import { CurrencyWidget } from "@/components/widgets/currency-widget"
import { QuoteWidget } from "@/components/widgets/quote-widget"
import { SocialFeed } from "@/components/widgets/social-feed"

export default function HomePage() {
  return (
    <div>
      <HeroSlider />

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-4xl font-bold mb-8 text-balance">Останні новини</h2>
            <FeaturedNews />
          </div>

          <aside className="space-y-6">
            <WeatherWidget />
            <CurrencyWidget />
            <QuoteWidget />
            <SocialFeed />
          </aside>
        </div>
      </div>
    </div>
  )
}
