"use client"

import { Calendar, User, ArrowLeft, Share2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useParams, useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { newsArticles } from "@/data/news-data"

export default function NewsArticlePage() {
  const params = useParams()
  const router = useRouter()
  const [copied, setCopied] = useState(false)

  const articleId = params?.id ? Number.parseInt(String(params.id), 10) : null
  const article = articleId ? newsArticles.find((item) => item.id === articleId) : null

  useEffect(() => {
    if (articleId && !article) {
      router.push('/news')
    }
  }, [articleId, article, router])

  if (!article) {
    return null
  }

  const handleShare = () => {
    const url = window.location.href
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <Link href="/news">
        <Button variant="ghost" className="mb-6 font-mono">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Повернутися до новин
        </Button>
      </Link>

      <div className="relative w-full h-96 mb-8 rounded-lg overflow-hidden">
        <img src={article.image || "/placeholder.svg"} alt={article.title} className="w-full h-full object-cover" />
        <span className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1.5 text-sm font-mono tracking-wider uppercase">
          {article.category}
        </span>
      </div>

      <h1 className="text-5xl font-bold mb-6 text-balance">{article.title}</h1>

      <div className="flex flex-wrap items-center gap-4 text-sm font-mono text-muted-foreground mb-8 pb-8 border-b">
        <span className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          {article.date}
        </span>
        <span className="flex items-center gap-2">
          <User className="w-4 h-4" />
          {article.author}
        </span>
        <Button variant="outline" size="sm" className="ml-auto font-mono bg-transparent" onClick={handleShare}>
          <Share2 className="w-4 h-4 mr-2" />
          {copied ? "Скопійовано!" : "Поділитися"}
        </Button>
      </div>

      {article.content && (
        <article
          className="prose prose-lg max-w-none prose-headings:font-bold prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4 prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-3 prose-p:leading-relaxed prose-p:mb-4 prose-ul:my-4 prose-li:mb-2"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      )}
    </div>
  )
}
