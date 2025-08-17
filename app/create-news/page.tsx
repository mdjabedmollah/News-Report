"use client"

import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { ArticleForm, type ArticleFormData } from "@/components/news/article-form"
import { useNewsStore } from "@/lib/news-store"
import { useAuthStore } from "@/lib/auth-store"
import { useState } from "react"

export default function CreateNewsPage() {
  const router = useRouter()
  const { createArticle } = useNewsStore()
  const { user } = useAuthStore()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (data: ArticleFormData) => {
    if (!user) {
      return { success: false, error: "You must be logged in to create articles" }
    }

    setIsLoading(true)

    const result = await createArticle({
      ...data,
      author: user.name,
      authorId: user.id,
    })

    setIsLoading(false)

    if (result.success) {
      router.push(`/news/${result.id}`)
    }

    return result
  }

  const handleCancel = () => {
    router.push("/dashboard")
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 py-8">
          <div className="container px-4">
            <ArticleForm mode="create" onSubmit={handleSubmit} onCancel={handleCancel} isLoading={isLoading} />
          </div>
        </main>

        <Footer />
      </div>
    </ProtectedRoute>
  )
}
