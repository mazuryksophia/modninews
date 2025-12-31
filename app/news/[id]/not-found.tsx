import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-24 text-center">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <h2 className="text-3xl font-bold mb-6">Статтю не знайдено</h2>
      <p className="text-xl text-muted-foreground mb-8 font-mono">На жаль, ця стаття не існує або була видалена</p>
      <Link href="/news">
        <Button size="lg" className="font-mono">
          Повернутися до новин
        </Button>
      </Link>
    </div>
  )
}
