import { create } from "zustand"

export interface NewsArticle {
  id: string
  title: string
  description: string
  content: string
  category: string
  author: string
  authorId: string
  publishedAt: string
  image: string
  tags: string[]
  readTime: number
  views: number
}

interface NewsState {
  articles: NewsArticle[]
  categories: string[]
  isLoading: boolean
  searchQuery: string
  selectedCategory: string
  fetchArticles: () => Promise<void>
  getArticleById: (id: string) => NewsArticle | undefined
  searchArticles: (query: string) => void
  filterByCategory: (category: string) => void
  getFilteredArticles: () => NewsArticle[]
  incrementViews: (id: string) => void
  createArticle: (
    article: Omit<NewsArticle, "id" | "publishedAt" | "views">,
  ) => Promise<{ success: boolean; id?: string; error?: string }>
  updateArticle: (id: string, updates: Partial<NewsArticle>) => Promise<{ success: boolean; error?: string }>
  deleteArticle: (id: string) => Promise<{ success: boolean; error?: string }>
}

// Mock news data
const mockArticles: NewsArticle[] = [
  {
    id: "1",
    title: "Breaking: Major Technology Breakthrough Announced",
    description:
      "Scientists have made a significant discovery that could revolutionize the tech industry with new quantum computing advances.",
    content: `
      <p>In a groundbreaking announcement today, researchers at the International Technology Institute revealed a major breakthrough in quantum computing that promises to revolutionize the technology industry.</p>
      
      <p>The new quantum processor, dubbed "QuantumCore X1," demonstrates unprecedented computational power, capable of solving complex problems that would take traditional computers thousands of years to complete.</p>
      
      <h2>Key Features</h2>
      <ul>
        <li>1000x faster processing speed than current quantum computers</li>
        <li>Room temperature operation - no need for extreme cooling</li>
        <li>Scalable architecture for commercial applications</li>
        <li>Error correction rates below 0.001%</li>
      </ul>
      
      <p>Dr. Sarah Chen, lead researcher on the project, stated: "This breakthrough represents a paradigm shift in computing. We're not just talking about incremental improvements, but a fundamental leap forward that will impact everything from drug discovery to financial modeling."</p>
      
      <p>The technology is expected to be commercially available within the next 3-5 years, with early applications in cryptography, artificial intelligence, and scientific research.</p>
    `,
    category: "Technology",
    author: "John Smith",
    authorId: "1",
    publishedAt: "2024-01-15T10:00:00Z",
    image: "/technology-breakthrough.png",
    tags: ["quantum computing", "technology", "innovation", "science"],
    readTime: 5,
    views: 1250,
  },
  {
    id: "2",
    title: "Global Climate Summit Reaches Historic Agreement",
    description:
      "World leaders unite on unprecedented climate action plan for the next decade with binding commitments.",
    content: `
      <p>After two weeks of intense negotiations, world leaders at the Global Climate Summit have reached a historic agreement that sets ambitious targets for carbon reduction and renewable energy adoption.</p>
      
      <p>The agreement, signed by 195 countries, includes legally binding commitments to reduce greenhouse gas emissions by 50% by 2030 and achieve net-zero emissions by 2050.</p>
      
      <h2>Key Commitments</h2>
      <ul>
        <li>$500 billion annual fund for developing nations</li>
        <li>Phase out coal power by 2035</li>
        <li>Protect 30% of land and oceans by 2030</li>
        <li>Triple renewable energy capacity by 2030</li>
      </ul>
      
      <p>UN Secretary-General António Guterres called it "a turning point in our fight against climate change," while environmental groups praised the agreement as the most comprehensive climate action plan ever adopted.</p>
      
      <p>The agreement will be implemented through national action plans, with progress reviewed annually and penalties for non-compliance.</p>
    `,
    category: "Environment",
    author: "Sarah Johnson",
    authorId: "1",
    publishedAt: "2024-01-14T14:30:00Z",
    image: "/climate-summit-global.png",
    tags: ["climate change", "environment", "politics", "global"],
    readTime: 4,
    views: 2100,
  },
  {
    id: "3",
    title: "Stock Markets Hit Record Highs Amid Economic Recovery",
    description:
      "Financial markets show strong performance as economic indicators point to sustained growth and investor confidence returns.",
    content: `
      <p>Global stock markets reached new record highs today as investors responded positively to strong economic data and corporate earnings reports that exceeded expectations.</p>
      
      <p>The S&P 500 closed at an all-time high of 4,850 points, while the Dow Jones Industrial Average surpassed 38,000 for the first time in history. International markets also showed strong gains, with the FTSE 100 and Nikkei 225 posting significant increases.</p>
      
      <h2>Economic Indicators</h2>
      <ul>
        <li>GDP growth of 3.2% in the last quarter</li>
        <li>Unemployment rate drops to 3.5%</li>
        <li>Consumer confidence index at 5-year high</li>
        <li>Corporate earnings up 15% year-over-year</li>
      </ul>
      
      <p>Market analysts attribute the surge to a combination of factors including strong consumer spending, robust job growth, and optimism about technological innovation driving productivity gains.</p>
      
      <p>"We're seeing a perfect storm of positive economic indicators," said Chief Market Strategist Jennifer Williams. "The fundamentals are strong, and investor sentiment has shifted decisively positive."</p>
    `,
    category: "Business",
    author: "Mike Davis",
    authorId: "1",
    publishedAt: "2024-01-13T16:45:00Z",
    image: "/stock-market-analysis.png",
    tags: ["finance", "economy", "stocks", "business"],
    readTime: 3,
    views: 1800,
  },
  {
    id: "4",
    title: "Revolutionary Medical Treatment Shows Promise",
    description:
      "New clinical trial results demonstrate breakthrough in treating chronic diseases with gene therapy approaches.",
    content: `
      <p>A revolutionary gene therapy treatment has shown remarkable success in clinical trials, offering new hope for patients with previously incurable genetic disorders.</p>
      
      <p>The treatment, developed by BioGenetics Corp, uses CRISPR technology to correct genetic mutations at the cellular level, effectively curing diseases that have plagued families for generations.</p>
      
      <h2>Trial Results</h2>
      <ul>
        <li>95% success rate in treating sickle cell disease</li>
        <li>Complete remission in 80% of patients with inherited blindness</li>
        <li>Significant improvement in muscular dystrophy patients</li>
        <li>No serious adverse effects reported</li>
      </ul>
      
      <p>Dr. Emily Chen, lead researcher, explained: "This represents a fundamental shift from treating symptoms to actually curing the underlying genetic cause of disease. We're essentially rewriting the genetic code to eliminate disease-causing mutations."</p>
      
      <p>The FDA has granted breakthrough therapy designation, potentially accelerating approval for widespread use within the next two years.</p>
    `,
    category: "Health",
    author: "Dr. Emily Chen",
    authorId: "1",
    publishedAt: "2024-01-12T09:15:00Z",
    image: "/medical-research-lab.png",
    tags: ["medicine", "genetics", "healthcare", "research"],
    readTime: 6,
    views: 3200,
  },
  {
    id: "5",
    title: "Space Exploration Mission Achieves Milestone",
    description:
      "Latest space mission successfully completes critical phase of deep space exploration with groundbreaking discoveries.",
    content: `
      <p>NASA's Artemis Deep Space Mission has achieved a major milestone, successfully completing its journey to the outer solar system and beginning detailed exploration of Jupiter's moons.</p>
      
      <p>The spacecraft, equipped with advanced scientific instruments, has already made several groundbreaking discoveries, including evidence of subsurface oceans on Europa and complex organic compounds on Ganymede.</p>
      
      <h2>Mission Achievements</h2>
      <ul>
        <li>Successful 2.5-year journey to Jupiter system</li>
        <li>High-resolution mapping of Europa's surface</li>
        <li>Detection of water vapor plumes on Enceladus</li>
        <li>Analysis of atmospheric composition on Titan</li>
      </ul>
      
      <p>Mission Director Dr. Robert Martinez stated: "These discoveries bring us closer to answering one of humanity's most profound questions: Are we alone in the universe? The evidence for potentially habitable environments is stronger than ever."</p>
      
      <p>The mission will continue for another three years, with plans to deploy surface landers on Europa and Ganymede to search for signs of microbial life.</p>
    `,
    category: "Science",
    author: "Alex Rodriguez",
    authorId: "1",
    publishedAt: "2024-01-11T11:20:00Z",
    image: "/vast-space-exploration.png",
    tags: ["space", "NASA", "exploration", "science"],
    readTime: 4,
    views: 2800,
  },
  {
    id: "6",
    title: "International Sports Championship Concludes",
    description:
      "Thrilling finale to the world championship with record-breaking performances and unexpected victories.",
    content: `
      <p>The 2024 World Athletics Championship concluded with a spectacular finale that saw multiple world records broken and several surprise victories that will be remembered for years to come.</p>
      
      <p>The final day of competition featured the men's and women's marathon events, where both winners set new championship records in perfect weather conditions.</p>
      
      <h2>Record Highlights</h2>
      <ul>
        <li>Men's 100m world record: 9.58 seconds</li>
        <li>Women's marathon championship record: 2:14:32</li>
        <li>High jump world record: 2.47 meters</li>
        <li>4x100m relay world record: 36.84 seconds</li>
      </ul>
      
      <p>The championship also marked several historic firsts, including the first gold medal for several emerging nations and breakthrough performances by athletes who overcame significant personal challenges.</p>
      
      <p>"This championship has shown us the incredible power of human determination and athletic excellence," said International Athletics Federation President Lord Sebastian Coe. "These athletes have inspired millions around the world."</p>
    `,
    category: "Sports",
    author: "Lisa Thompson",
    authorId: "1",
    publishedAt: "2024-01-10T18:30:00Z",
    image: "/sports-championship-celebration.png",
    tags: ["athletics", "sports", "records", "championship"],
    readTime: 3,
    views: 1950,
  },
]

const categories = ["All", "Technology", "Environment", "Business", "Health", "Science", "Sports"]

export const useNewsStore = create<NewsState>((set, get) => ({
  articles: mockArticles,
  categories,
  isLoading: false,
  searchQuery: "",
  selectedCategory: "All",

  fetchArticles: async () => {
    set({ isLoading: true })
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    set({ articles: mockArticles, isLoading: false })
  },

  getArticleById: (id: string) => {
    const { articles } = get()
    return articles.find((article) => article.id === id)
  },

  searchArticles: (query: string) => {
    set({ searchQuery: query })
  },

  filterByCategory: (category: string) => {
    set({ selectedCategory: category })
  },

  getFilteredArticles: () => {
    const { articles, searchQuery, selectedCategory } = get()
    let filtered = articles

    // Filter by category
    if (selectedCategory !== "All") {
      filtered = filtered.filter((article) => article.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (article) =>
          article.title.toLowerCase().includes(query) ||
          article.description.toLowerCase().includes(query) ||
          article.tags.some((tag) => tag.toLowerCase().includes(query)),
      )
    }

    return filtered.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
  },

  incrementViews: (id: string) => {
    set((state) => ({
      articles: state.articles.map((article) =>
        article.id === id ? { ...article, views: article.views + 1 } : article,
      ),
    }))
  },

  createArticle: async (articleData) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const newArticle: NewsArticle = {
        ...articleData,
        id: Date.now().toString(),
        publishedAt: new Date().toISOString(),
        views: 0,
      }

      // Add to mock articles array
      mockArticles.unshift(newArticle)

      set((state) => ({
        articles: [newArticle, ...state.articles],
      }))

      return { success: true, id: newArticle.id }
    } catch (error) {
      return { success: false, error: "Failed to create article" }
    }
  },

  updateArticle: async (id, updates) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Update in mock articles array
      const articleIndex = mockArticles.findIndex((article) => article.id === id)
      if (articleIndex !== -1) {
        mockArticles[articleIndex] = { ...mockArticles[articleIndex], ...updates }
      }

      set((state) => ({
        articles: state.articles.map((article) => (article.id === id ? { ...article, ...updates } : article)),
      }))

      return { success: true }
    } catch (error) {
      return { success: false, error: "Failed to update article" }
    }
  },

  deleteArticle: async (id) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Remove from mock articles array
      const articleIndex = mockArticles.findIndex((article) => article.id === id)
      if (articleIndex !== -1) {
        mockArticles.splice(articleIndex, 1)
      }

      set((state) => ({
        articles: state.articles.filter((article) => article.id !== id),
      }))

      return { success: true }
    } catch (error) {
      return { success: false, error: "Failed to delete article" }
    }
  },
}))
