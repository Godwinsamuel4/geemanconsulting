
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  ArrowLeft, 
  Search, 
  Calendar, 
  User, 
  Clock,
  ArrowRight
} from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

const blogPosts = [
  {
    id: 1,
    title: "The Future of Digital Marketing in 2024",
    excerpt: "Explore the latest trends and technologies shaping the digital marketing landscape this year.",
    content: "Digital marketing continues to evolve at a rapid pace...",
    author: "Sarah Johnson",
    date: "2024-01-15",
    readTime: "5 min read",
    category: "Marketing",
    tags: ["Digital Marketing", "Trends", "Technology"],
    image: "/api/placeholder/600/300"
  },
  {
    id: 2,
    title: "Building Effective Data Visualization Dashboards",
    excerpt: "Learn best practices for creating dashboards that tell compelling data stories.",
    content: "Data visualization is more than just pretty charts...",
    author: "Dr. Michael Chen",
    date: "2024-01-12",
    readTime: "7 min read",
    category: "Data Science",
    tags: ["Data Visualization", "Analytics", "Business Intelligence"],
    image: "/api/placeholder/600/300"
  },
  {
    id: 3,
    title: "Leadership Strategies for Remote Teams",
    excerpt: "Essential techniques for managing and motivating distributed teams effectively.",
    content: "Remote work has fundamentally changed how we lead teams...",
    author: "Emily Davis",
    date: "2024-01-10",
    readTime: "6 min read",
    category: "Leadership",
    tags: ["Leadership", "Remote Work", "Team Management"],
    image: "/api/placeholder/600/300"
  },
  {
    id: 4,
    title: "Introduction to Machine Learning for Business",
    excerpt: "A practical guide to implementing ML solutions in your business operations.",
    content: "Machine learning doesn't have to be intimidating for business leaders...",
    author: "Alex Rodriguez",
    date: "2024-01-08",
    readTime: "8 min read",
    category: "Technology",
    tags: ["Machine Learning", "AI", "Business Technology"],
    image: "/api/placeholder/600/300"
  },
  {
    id: 5,
    title: "Financial Planning in Uncertain Times",
    excerpt: "Strategic approaches to personal and business financial planning during market volatility.",
    content: "Uncertainty is the only certainty in today's financial markets...",
    author: "David Kim",
    date: "2024-01-05",
    readTime: "9 min read",
    category: "Finance",
    tags: ["Financial Planning", "Investment", "Risk Management"],
    image: "/api/placeholder/600/300"
  },
  {
    id: 6,
    title: "Project Management Best Practices",
    excerpt: "Proven methodologies and tools for successful project delivery in any industry.",
    content: "Effective project management is the backbone of business success...",
    author: "Lisa Thompson",
    date: "2024-01-03",
    readTime: "6 min read",
    category: "Management",
    tags: ["Project Management", "Methodology", "Productivity"],
    image: "/api/placeholder/600/300"
  }
];

const categories = ["All", "Marketing", "Data Science", "Leadership", "Technology", "Finance", "Management"];

export default function Blog() {
  const [, navigate] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleReadMore = (postId: number) => {
    navigate(`/blog/${postId}`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <Header />

      <main className="pt-20">
        {/* Page Header */}
        <section className="py-12 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-6">
              <Button
                variant="ghost"
                onClick={() => navigate("/")}
                className="text-primary-foreground hover:bg-primary-foreground/10"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-accent">Blog</span>
            </h1>
            <p className="text-xl text-primary-foreground/90 max-w-3xl">
              Stay updated with the latest insights, trends, and best practices in business, technology, and professional development.
            </p>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="py-8 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Blog Posts */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No articles found matching your criteria.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                  <Card key={post.id} className="overflow-hidden hover-elevate transition-all duration-300">
                    <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10">
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                        Blog Image Placeholder
                      </div>
                    </div>
                    
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge>{post.category}</Badge>
                        <span className="text-sm text-muted-foreground">•</span>
                        <span className="text-sm text-muted-foreground">{post.readTime}</span>
                      </div>
                      <CardTitle className="line-clamp-2 hover:text-accent transition-colors">
                        {post.title}
                      </CardTitle>
                    </CardHeader>
                    
                    <CardContent>
                      <p className="text-muted-foreground mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <User className="h-4 w-4" />
                          <span>{post.author}</span>
                          <span>•</span>
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(post.date).toLocaleDateString()}</span>
                        </div>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleReadMore(post.id)}
                          className="group"
                        >
                          Read More
                          <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mt-3">
                        {post.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
