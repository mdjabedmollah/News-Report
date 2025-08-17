"use client"

import { useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewsCard } from "@/components/news/news-card"
import { NewsFilters } from "@/components/news/news-filters"
import { useNewsStore } from "@/lib/news-store"
import { Loader2 } from "lucide-react"

export default function NewsPage() {
  const { isLoading, fetchArticles, getFilteredArticles } = useNewsStore()
  const articles = getFilteredArticles()

  useEffect(() => {
    fetchArticles()
  }, [fetchArticles])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-8">
        <div className="container px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Latest News</h1>
            <p className="text-muted-foreground">Stay updated with the latest stories and breaking news</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24">
                <NewsFilters />
              </div>
            </aside>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
                    <p className="text-muted-foreground">Loading articles...</p>
                  </div>
                </div>
              ) : articles.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">No articles found matching your criteria.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {articles.map((article, index) => (
                    <NewsCard key={article.id} article={article} featured={index === 0} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
