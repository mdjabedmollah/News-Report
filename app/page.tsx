import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, User, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  // Mock data for top news - will be replaced with API calls
  const topNews = [
    {
      id: 1,
      title: "Breaking: Major Technology Breakthrough Announced",
      description: "Scientists have made a significant discovery that could revolutionize the tech industry...",
      category: "Technology",
      author: "John Smith",
      publishedAt: "2 hours ago",
      image: "/technology-breakthrough.png",
    },
    {
      id: 2,
      title: "Global Climate Summit Reaches Historic Agreement",
      description: "World leaders unite on unprecedented climate action plan for the next decade...",
      category: "Environment",
      author: "Sarah Johnson",
      publishedAt: "4 hours ago",
      image: "/climate-summit-global.png",
    },
    {
      id: 3,
      title: "Stock Markets Hit Record Highs Amid Economic Recovery",
      description: "Financial markets show strong performance as economic indicators point to sustained growth...",
      category: "Business",
      author: "Mike Davis",
      publishedAt: "6 hours ago",
      image: "/stock-market-analysis.png",
    },
    {
      id: 4,
      title: "Revolutionary Medical Treatment Shows Promise",
      description: "New clinical trial results demonstrate breakthrough in treating chronic diseases...",
      category: "Health",
      author: "Dr. Emily Chen",
      publishedAt: "8 hours ago",
      image: "/medical-research-lab.png",
    },
    {
      id: 5,
      title: "Space Exploration Mission Achieves Milestone",
      description: "Latest space mission successfully completes critical phase of deep space exploration...",
      category: "Science",
      author: "Alex Rodriguez",
      publishedAt: "10 hours ago",
      image: "/vast-space-exploration.png",
    },
    {
      id: 6,
      title: "International Sports Championship Concludes",
      description: "Thrilling finale to the world championship with record-breaking performances...",
      category: "Sports",
      author: "Lisa Thompson",
      publishedAt: "12 hours ago",
      image: "/sports-championship-celebration.png",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16 lg:py-24">
          <div className="container px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground">
                Stay Informed with <span className="text-primary">NewsHub</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Your trusted source for breaking news, in-depth analysis, and stories that matter.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link href="/news">
                    Explore All News
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/register">Join Our Community</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Top News Section */}
        <section className="py-16">
          <div className="container px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Latest News</h2>
              <p className="text-muted-foreground">Stay updated with the most recent stories</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topNews.map((article) => (
                <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video overflow-hidden">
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
                        {article.publishedAt}
                      </div>
                    </div>
                    <CardTitle className="line-clamp-2 hover:text-primary transition-colors">
                      <Link href={`/news/${article.id}`}>{article.title}</Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="line-clamp-3 mb-4">{article.description}</CardDescription>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <User className="h-3 w-3 mr-1" />
                      {article.author}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="outline" size="lg" asChild>
                <Link href="/news">
                  View All News
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-muted py-16">
          <div className="container px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose NewsHub?</h2>
              <p className="text-muted-foreground">Discover what makes us your go-to news source</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                  <Clock className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Real-time Updates</h3>
                <p className="text-muted-foreground">
                  Get breaking news as it happens with our real-time notification system.
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                  <User className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Expert Journalism</h3>
                <p className="text-muted-foreground">
                  Our team of experienced journalists brings you accurate and unbiased reporting.
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                  <ArrowRight className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Personalized Content</h3>
                <p className="text-muted-foreground">
                  Create an account to get personalized news recommendations and publish your own articles.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
