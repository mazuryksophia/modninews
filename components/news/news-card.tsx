import Link from "next/link"
import { Calendar, User, MessageSquare } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import type { NewsArticle } from "@/data/news-data"

interface NewsCardProps {
  article: NewsArticle
  variant?: "default" | "featured"
  showComments?: boolean
}

export function NewsCard({ article, variant = "default", showComments = true }: NewsCardProps) {
  if (variant === "featured") {
    return (
      <Card className="overflow-hidden hover:shadow-lg transition-shadow">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative h-64 md:h-auto">
            <img src={article.image || "/placeholder.svg"} alt={article.title} className="w-full h-full object-cover" />
            <span className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 text-xs font-mono tracking-wider uppercase">
              {article.category}
            </span>
          </div>

          <div className="p-6 flex flex-col justify-between">
            <div>
              <CardHeader className="p-0 mb-4">
                <Link href={`/news/${article.id}`}>
                  <h3 className="text-2xl font-bold hover:text-primary transition-colors text-balance">{article.title}</h3>
                </Link>
              </CardHeader>

              <CardContent className="p-0 mb-4">
                <p className="text-muted-foreground font-mono text-sm leading-relaxed text-pretty">{article.excerpt}</p>
              </CardContent>
            </div>

            <CardFooter className="p-0 flex items-center gap-4 text-xs font-mono text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {article.date}
              </span>
              <span className="flex items-center gap-1">
                <User className="w-4 h-4" />
                {article.author}
              </span>
            </CardFooter>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
      <div className="relative h-48">
        <img src={article.image || "/placeholder.svg"} alt={article.title} className="w-full h-full object-cover" />
        <span className="absolute top-3 left-3 bg-primary text-primary-foreground px-2 py-1 text-xs font-mono tracking-wider uppercase">
          {article.category}
        </span>
      </div>

      <CardHeader>
        <Link href={`/news/${article.id}`}>
          <h3 className="text-xl font-bold hover:text-primary transition-colors text-balance">{article.title}</h3>
        </Link>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="text-muted-foreground font-mono text-sm leading-relaxed text-pretty">{article.excerpt}</p>
      </CardContent>

      <CardFooter className="flex flex-wrap items-center gap-3 text-xs font-mono text-muted-foreground">
        <span className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          {article.date}
        </span>
        <span className="flex items-center gap-1">
          <User className="w-3 h-3" />
          {article.author}
        </span>
        {showComments && (
          <span className="flex items-center gap-1">
            <MessageSquare className="w-3 h-3" />
            {article.comments}
          </span>
        )}
      </CardFooter>
    </Card>
  )
}

