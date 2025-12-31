import { NewsCard } from "@/components/news/news-card"
import { newsArticles } from "@/data/news-data"

export function FeaturedNews() {
  const featuredArticles = newsArticles.slice(0, 3)

  return (
    <div className="space-y-8">
      {featuredArticles.map((article) => (
        <NewsCard key={article.id} article={article} variant="featured" showComments={false} />
      ))}
    </div>
  )
}

