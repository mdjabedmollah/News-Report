import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, User, Eye } from "lucide-react"
import type { NewsArticle } from "@/lib/news-store"

interface NewsCardProps {
  article: NewsArticle
  featured?: boolean
}

export function NewsCard({ article, featured = false }: NewsCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours} hours ago`
    if (diffInHours < 48) return "Yesterday"
    return date.toLocaleDateString()
  }

  return (
    <Card className={`overflow-hidden hover:shadow-lg transition-all duration-300 ${featured ? "md:col-span-2" : ""}`}>
      <div className={`aspect-video overflow-hidden ${featured ? "md:aspect-[2/1]" : ""}`}>
        <img
          src={article.image || "/placeholder.svg"}
          alt={article.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <CardHeader className="space-y-2">
        <div className="flex items-center justify-between">
          <Badge variant="secondary">{article.category}</Badge>
          <div className="flex items-center text-sm text-muted-foreground">
            <Clock className="h-3 w-3 mr-1" />
            {formatDate(article.publishedAt)}
          </div>
        </div>
        <CardTitle className={`line-clamp-2 hover:text-primary transition-colors ${featured ? "text-xl" : ""}`}>
          <Link href={`/news/${article.id}`}>{article.title}</Link>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className={`line-clamp-3 mb-4 ${featured ? "text-base" : ""}`}>
          {article.description}
        </CardDescription>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center">
            <User className="h-3 w-3 mr-1" />
            {article.author}
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Eye className="h-3 w-3 mr-1" />
              {article.views.toLocaleString()}
            </div>
            <span>{article.readTime} min read</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
