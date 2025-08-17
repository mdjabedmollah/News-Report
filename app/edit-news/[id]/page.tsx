"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { ArticleForm, type ArticleFormData } from "@/components/news/article-form"
import { useNewsStore } from "@/lib/news-store"
import { useAuthStore } from "@/lib/auth-store"
import { Loader2 } from "lucide-react"

export default function EditNewsPage() {
  const params = useParams()
  const router = useRouter()
  const { getArticleById, updateArticle, fetchArticles } = useNewsStore()
  const { user } = useAuthStore()
  const [isLoading, setIsLoading] = useState(false)
  const [isPageLoading, setIsPageLoading] = useState(true)

  const articleId = params.id as string
  const article = getArticleById(articleId)

  useEffect(() => {
    const loadData = async () => {
      await fetchArticles()
      setIsPageLoading(false)
    }
    loadData()
  }, [fetchArticles])

  // Check if user owns this article
  const canEdit = article && user && article.authorId === user.id

  const handleSubmit = async (data: ArticleFormData) => {
    if (!canEdit) {
      return { success: false, error: "You don't have permission to edit this article" }
    }

    setIsLoading(true)

    const result = await updateArticle(articleId, data)

    setIsLoading(false)

    if (result.success) {
      router.push(`/news/${articleId}`)
    }

    return result
  }

  const handleCancel = () => {
    router.push(`/news/${articleId}`)
  }

  if (isPageLoading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
              <p className="text-muted-foreground">Loading article...</p>
            </div>
          </main>
          <Footer />
        </div>
      </ProtectedRoute>
    )
  }

  if (!article) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-4">Article Not Found</h1>
              <p className="text-muted-foreground mb-6">The article you're trying to edit doesn't exist.</p>
            </div>
          </main>
          <Footer />
        </div>
      </ProtectedRoute>
    )
  }

  if (!canEdit) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
              <p className="text-muted-foreground mb-6">You don't have permission to edit this article.</p>
            </div>
          </main>
          <Footer />
        </div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 py-8">
          <div className="container px-4">
            <ArticleForm
              mode="edit"
              initialData={article}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              isLoading={isLoading}
            />
          </div>
        </main>

        <Footer />
      </div>
    </ProtectedRoute>
  )
}
