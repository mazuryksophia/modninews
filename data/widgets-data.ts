import { Cloud, Facebook, Instagram, Twitter, type LucideIcon } from "lucide-react"

export interface WeatherData {
  city: string
  temp: number
  condition: string
  icon: LucideIcon
}

export interface CurrencyRate {
  currency: string
  rate: number
  change: number
  trend: "up" | "down"
}

export interface Quote {
  text: string
  author: string
}

export interface SocialMediaPlatform {
  name: string
  url: string
  followers: string
  icon: LucideIcon
}

export const weatherData: WeatherData = {
  city: "Київ",
  temp: 2,
  condition: "Хмарно",
  icon: Cloud,
}

export const currencyRates: CurrencyRate[] = [
  { currency: "USD", rate: 41.25, change: 0.15, trend: "up" },
  { currency: "EUR", rate: 44.8, change: -0.2, trend: "down" },
  { currency: "GBP", rate: 52.1, change: 0.3, trend: "up" },
]

export const quotes: Quote[] = [
  {
    text: "Мода минає, стиль залишається назавжди.",
    author: "Коко Шанель",
  },
  {
    text: "Елегантність — це не привертання уваги, а незабутність.",
    author: "Джорджіо Армані",
  },
  {
    text: "Мода — це те, що виходить з моди.",
    author: "Коко Шанель",
  },
  {
    text: "Одягайтеся так, ніби ви йдете зустрічати свого найгіршого ворога.",
    author: "Коко Шанель",
  },
  {
    text: "Мода — це архітектура: це питання пропорцій.",
    author: "Коко Шанель",
  },
  {
    text: "Я не дизайнер одягу, я дизайнер мрій.",
    author: "Ральф Лорен",
  },
  {
    text: "Простота — це ключова нота всієї справжньої елегантності.",
    author: "Коко Шанель",
  },
  {
    text: "Будьте собою, всі інші ролі вже зайняті.",
    author: "Оскар Уайльд",
  },
]

export const socialMediaPlatforms: SocialMediaPlatform[] = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/UkrainianFashionWeek/?locale=uk_UA",
    followers: "35.4K підписників",
    icon: Facebook,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/ukrainianfashionweek_official/",
    followers: "65.3K підписників",
    icon: Instagram,
  },
]

