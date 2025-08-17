"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuthStore } from "@/lib/auth-store"
import { useNewsStore } from "@/lib/news-store"
import { PlusCircle, Edit, Trash2, Eye, Calendar, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const { user } = useAuthStore()
  const { articles, deleteArticle } = useNewsStore()
  const [userArticles, setUserArticles] = useState<any[]>([])
  const [stats, setStats] = useState({
    totalArticles: 0,
    totalViews: 0,
    totalReads: 0,
    avgViews: 0,
  })
  const [deletingId, setDeletingId] = useState<string | null>(null)

  useEffect(() => {
    if (user) {
      // Filter articles by current user
      const myArticles = articles.filter((article) => article.authorId === user.id)
      setUserArticles(myArticles)

      // Calculate stats
      const totalViews = myArticles.reduce((sum, article) => sum + article.views, 0)
      const totalReads = myArticles.reduce((sum, article) => sum + article.readTime, 0)
      setStats({
        totalArticles: myArticles.length,
        totalViews,
        totalReads,
        avgViews: myArticles.length > 0 ? Math.round(totalViews / myArticles.length) : 0,
      })
    }
  }, [user, articles])

  const handleDelete = async (articleId: string) => {
    if (!confirm("Are you sure you want to delete this article? This action cannot be undone.")) {
      return
    }

    setDeletingId(articleId)
    const result = await deleteArticle(articleId)
    setDeletingId(null)

    if (!result.success) {
      alert(result.error || "Failed to delete article")
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 py-8">
          <div className="container px-4 max-w-6xl mx-auto">
            {/* Welcome Section */}
            <div className="mb-8">
              <div className="flex items-center space-x-4 mb-6">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={user?.avatar || "/placeholder.svg"} alt={user?.name} />
                  <AvatarFallback className="text-lg">{user?.name?.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-3xl font-bold">Welcome back, {user?.name}!</h1>
                  <p className="text-muted-foreground">Manage your articles and track your performance</p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/create-news">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create New Article
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/profile">
                    <Edit className="mr-2 h-4 w-4" />
                    Edit Profile
                  </Link>
                </Button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Articles</CardTitle>
                  <Edit className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalArticles}</div>
                  <p className="text-xs text-muted-foreground">Published articles</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Views</CardTitle>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalViews.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">Across all articles</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Average Views</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.avgViews.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">Per article</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Member Since</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatDate(user?.createdAt || "")}</div>
                  <p className="text-xs text-muted-foreground">Join date</p>
                </CardContent>
              </Card>
            </div>

            {/* Content Tabs */}
            <Tabs defaultValue="articles" className="space-y-6">
              <TabsList>
                <TabsTrigger value="articles">My Articles</TabsTrigger>
                <TabsTrigger value="drafts">Drafts</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="articles" className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Published Articles</h2>
                  <Button asChild>
                    <Link href="/create-news">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      New Article
                    </Link>
                  </Button>
                </div>

                {userArticles.length === 0 ? (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12">
                      <Edit className="h-12 w-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No articles yet</h3>
                      <p className="text-muted-foreground text-center mb-6">
                        Start sharing your thoughts and expertise with the world.
                      </p>
                      <Button asChild>
                        <Link href="/create-news">Create Your First Article</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {userArticles.map((article) => (
                      <Card key={article.id}>
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex-1 space-y-2">
                              <div className="flex items-center space-x-2">
                                <Badge variant="secondary">{article.category}</Badge>
                                <span className="text-sm text-muted-foreground">{formatDate(article.publishedAt)}</span>
                              </div>
                              <h3 className="text-lg font-semibold hover:text-primary transition-colors">
                                <Link href={`/news/${article.id}`}>{article.title}</Link>
                              </h3>
                              <p className="text-muted-foreground line-clamp-2">{article.description}</p>
                              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                <div className="flex items-center">
                                  <Eye className="h-3 w-3 mr-1" />
                                  {article.views.toLocaleString()} views
                                </div>
                                <span>{article.readTime} min read</span>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2 ml-4">
                              <Button variant="outline" size="sm" asChild>
                                <Link href={`/edit-news/${article.id}`}>
                                  <Edit className="h-3 w-3" />
                                </Link>
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDelete(article.id)}
                                disabled={deletingId === article.id}
                              >
                                {deletingId === article.id ? (
                                  <div className="h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                ) : (
                                  <Trash2 className="h-3 w-3" />
                                )}
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="drafts">
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Edit className="h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No drafts</h3>
                    <p className="text-muted-foreground text-center">
                      Your draft articles will appear here when you save them.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="analytics">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Performance Overview</CardTitle>
                      <CardDescription>Your content performance metrics</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Total Engagement</span>
                        <span className="font-semibold">{stats.totalViews.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Articles Published</span>
                        <span className="font-semibold">{stats.totalArticles}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Average Views per Article</span>
                        <span className="font-semibold">{stats.avgViews}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Popular Categories</CardTitle>
                      <CardDescription>Your most successful content categories</CardDescription>
                    </CardHeader>
                    <CardContent>
                      {userArticles.length > 0 ? (
                        <div className="space-y-3">
                          {Array.from(new Set(userArticles.map((a) => a.category))).map((category) => {
                            const categoryArticles = userArticles.filter((a) => a.category === category)
                            const totalViews = categoryArticles.reduce((sum, a) => sum + a.views, 0)
                            return (
                              <div key={category} className="flex justify-between items-center">
                                <Badge variant="outline">{category}</Badge>
                                <span className="text-sm text-muted-foreground">
                                  {totalViews.toLocaleString()} views
                                </span>
                              </div>
                            )
                          })}
                        </div>
                      ) : (
                        <p className="text-muted-foreground text-sm">No data available yet.</p>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>

        <Footer />
      </div>
    </ProtectedRoute>
  )
}
