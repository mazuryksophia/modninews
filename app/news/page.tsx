"use client"

import { useSearchParams } from "next/navigation"
import { useMemo } from "react"
import { NewsCard } from "@/components/news/news-card"
import { EmptyState } from "@/components/ui/empty-state"
import { Search } from "lucide-react"
import { newsArticles } from "@/data/news-data"

export default function NewsPage() {
  const searchParams = useSearchParams()
  const searchQuery = searchParams.get("search") || ""

  const filteredNews = useMemo(() => {
    if (!searchQuery.trim()) return newsArticles

    const query = searchQuery.toLowerCase()
    return newsArticles.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.excerpt.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.author.toLowerCase().includes(query),
    )
  }, [searchQuery])

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-5xl font-bold mb-8 text-balance">
        {searchQuery ? `Результати пошуку: "${searchQuery}"` : "Всі новини"}
      </h1>

      {searchQuery && filteredNews.length === 0 && (
        <EmptyState
          icon={Search}
          message={`На жаль, за запитом "${searchQuery}" нічого не знайдено`}
          action={{ label: "Переглянути всі новини", href: "/news" }}
        />
      )}

      {searchQuery && filteredNews.length > 0 && (
        <p className="mb-6 text-muted-foreground font-mono">Знайдено результатів: {filteredNews.length}</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNews.map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  )
}
