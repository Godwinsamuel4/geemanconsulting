
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Calendar, 
  User, 
  Clock,
  Share,
  Facebook,
  Twitter,
  Linkedin
} from "lucide-react";
import { useLocation } from "wouter";

// Mock blog post data - in real app this would come from API
const blogPost = {
  id: 1,
  title: "The Future of Digital Marketing in 2024",
  content: `
    <h2>Introduction</h2>
    <p>Digital marketing continues to evolve at a rapid pace, with new technologies and strategies emerging every year. As we move through 2024, several key trends are shaping the future of how businesses connect with their audiences.</p>
    
    <h2>Key Trends to Watch</h2>
    
    <h3>1. Artificial Intelligence Integration</h3>
    <p>AI is revolutionizing digital marketing by enabling more personalized customer experiences, predictive analytics, and automated campaign optimization. From chatbots to content generation, AI tools are becoming essential for competitive marketing strategies.</p>
    
    <h3>2. Privacy-First Marketing</h3>
    <p>With increasing privacy regulations and the phase-out of third-party cookies, marketers are adapting to a privacy-first world. This shift is driving innovation in first-party data collection and contextual advertising.</p>
    
    <h3>3. Video-First Content Strategy</h3>
    <p>Video content continues to dominate digital platforms, with short-form videos, live streaming, and interactive video experiences becoming crucial for audience engagement.</p>
    
    <h2>Actionable Strategies</h2>
    <p>To succeed in this evolving landscape, businesses should:</p>
    <ul>
      <li>Invest in AI-powered marketing tools and training</li>
      <li>Develop robust first-party data collection strategies</li>
      <li>Create diverse video content across multiple platforms</li>
      <li>Focus on building authentic customer relationships</li>
    </ul>
    
    <h2>Conclusion</h2>
    <p>The future of digital marketing is bright for those who embrace change and innovation. By staying informed about emerging trends and adapting strategies accordingly, businesses can maintain competitive advantages in an increasingly digital world.</p>
  `,
  author: "Sarah Johnson",
  date: "2024-01-15",
  readTime: "5 min read",
  category: "Marketing",
  tags: ["Digital Marketing", "Trends", "Technology", "AI", "Privacy"],
  image: "/api/placeholder/800/400"
};

export default function BlogPost() {
  const [, navigate] = useLocation();

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = blogPost.title;
    
    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`);
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`);
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`);
        break;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <Header />

      <main className="pt-20">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Back Button */}
          <div className="mb-8">
            <Button
              variant="ghost"
              onClick={() => navigate("/blog")}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Button>
          </div>

          {/* Featured Image */}
          <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg mb-8">
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              Blog Image Placeholder
            </div>
          </div>

          {/* Article Header */}
          <header className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Badge>{blogPost.category}</Badge>
              <span className="text-sm text-muted-foreground">•</span>
              <span className="text-sm text-muted-foreground">{blogPost.readTime}</span>
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              {blogPost.title}
            </h1>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
              <div className="flex items-center gap-1">
                <User className="h-4 w-4" />
                <span>{blogPost.author}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{new Date(blogPost.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{blogPost.readTime}</span>
              </div>
            </div>

            {/* Share Buttons */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Share:</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleShare('facebook')}
              >
                <Facebook className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleShare('twitter')}
              >
                <Twitter className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleShare('linkedin')}
              >
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </header>

          {/* Article Content */}
          <div 
            className="prose prose-lg max-w-none dark:prose-invert prose-headings:text-foreground prose-p:text-foreground prose-li:text-foreground prose-strong:text-foreground"
            dangerouslySetInnerHTML={{ __html: blogPost.content }}
          />

          {/* Tags */}
          <div className="mt-12 pt-8 border-t">
            <h3 className="text-lg font-semibold mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {blogPost.tags.map((tag, index) => (
                <Badge key={index} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Author Bio */}
          <div className="mt-12 pt-8 border-t">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">{blogPost.author}</h3>
                <p className="text-muted-foreground">
                  {blogPost.author} is a digital marketing expert with over 10 years of experience 
                  helping businesses grow their online presence. She specializes in SEO, content 
                  marketing, and social media strategy.
                </p>
              </div>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
