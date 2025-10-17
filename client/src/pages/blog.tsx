import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "wouter";

const blogPosts = [
  {
    id: 1,
    title: "Why I Charge $10,000 for Websites (And Why It's Worth It)",
    excerpt: "Breaking down value-based pricing and showing the real ROI of premium web development services.",
    content: "In this comprehensive guide, we explore why premium web development costs more and delivers significantly better results than cheap alternatives...",
    author: "SJ Media Collective",
    date: "2025-01-15",
    readTime: "8 min read",
    category: "Business",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    featured: true
  },
  {
    id: 2,
    title: "Mobile-First Design: Why Your Website Needs It in 2025",
    excerpt: "Statistics on mobile usage and technical implementation details for better conversion rates.",
    content: "With over 60% of web traffic coming from mobile devices, mobile-first design isn't just a trend - it's a necessity...",
    author: "SJ Media Collective",
    date: "2025-01-12",
    readTime: "6 min read",
    category: "Development",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    featured: false
  },
  {
    id: 3,
    title: "The Complete Guide to Choosing a Web Developer",
    excerpt: "Red flags to avoid, questions to ask, and how to find the right developer for your project.",
    content: "Choosing the right web developer can make or break your online presence. Here's everything you need to know...",
    author: "SJ Media Collective",
    date: "2025-01-10",
    readTime: "10 min read",
    category: "Guide",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    featured: false
  },
  {
    id: 4,
    title: "Site Speed Matters: Real Tactics That Move the Needle",
    excerpt: "How performance budgets, caching, and smart image handling improve conversions.",
    content: "From performance budgets to CDNs and image formats, here are practical ways to speed up your site...",
    author: "SJ Media Collective",
    date: "2025-01-08",
    readTime: "7 min read",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    featured: false
  },
  {
    id: 5,
    title: "The Hidden Costs of Cheap Websites",
    excerpt: "Why budget websites end up costing more in the long run and what to look for instead.",
    content: "That $500 website might seem like a bargain, but here's why it could cost you thousands more...",
    author: "SJ Media Collective",
    date: "2025-01-05",
    readTime: "5 min read",
    category: "Business",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    featured: false
  },
  {
    id: 6,
    title: "Building Client Websites: My Development Process",
    excerpt: "A behind-the-scenes look at how we approach each project from discovery to deployment.",
    content: "Every successful project starts with a solid process. Here's exactly how we build websites that convert...",
    author: "SJ Media Collective",
    date: "2025-01-03",
    readTime: "9 min read",
    category: "Process",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    featured: false
  }
];

const categories = [
  { id: "all", label: "All Posts" },
  { id: "Business", label: "Business" },
  { id: "Development", label: "Development" },
  { id: "Technology", label: "Technology" },
  { id: "Guide", label: "Guide" },
  { id: "Process", label: "Process" }
];

export default function Blog() {
  return (
    <main className="pt-20" data-testid="blog-page">
      {/* Hero Section */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-float opacity-30"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-accent rounded-full animate-float opacity-40" style={{animationDelay: "2s"}}></div>
          <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-primary rounded-full animate-float opacity-20" style={{animationDelay: "4s"}}></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text" data-testid="blog-hero-title">
              Insights & Expertise
            </h1>
            <p className="text-xl text-muted-foreground mb-8" data-testid="blog-hero-subtitle">
              Learn from our experience building mobile-first websites, improving performance, and helping businesses succeed online
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 bg-card border-b border-border">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Featured Article</h2>
            {blogPosts.filter(post => post.featured).map((post) => (
              <Card key={post.id} className="bg-secondary border-border overflow-hidden card-hover" data-testid="featured-post">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-64 md:h-full object-cover"
                      data-testid="featured-post-image"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-primary text-primary-foreground">Featured</Badge>
                    </div>
                  </div>
                  <CardContent className="p-8 flex flex-col justify-center">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center">
                        <Calendar className="mr-2" size={16} />
                        {new Date(post.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center">
                        <Clock className="mr-2" size={16} />
                        {post.readTime}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-4" data-testid="featured-post-title">{post.title}</h3>
                    <p className="text-muted-foreground mb-6" data-testid="featured-post-excerpt">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="border-primary text-primary">
                        {post.category}
                      </Badge>
                      <Button variant="link" className="text-primary hover:underline p-0" data-testid="featured-post-read-more">
                        Read Full Article
                        <ArrowRight className="ml-2" size={16} />
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4" data-testid="blog-posts-title">Latest Articles</h2>
              <p className="text-xl text-muted-foreground" data-testid="blog-posts-subtitle">
                Stay updated with the latest trends in web development, design, and digital marketing
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.filter(post => !post.featured).map((post, index) => (
                <Card key={post.id} className="bg-card border-border card-hover overflow-hidden" data-testid={`blog-post-${index}`}>
                  <div className="relative">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-48 object-cover"
                      data-testid={`blog-post-image-${index}`}
                    />
                    <div className="absolute top-4 right-4">
                      <Badge variant="outline" className="border-primary text-primary bg-background/80">
                        {post.category}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center">
                        <Calendar className="mr-2" size={14} />
                        {new Date(post.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center">
                        <Clock className="mr-2" size={14} />
                        {post.readTime}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-3" data-testid={`blog-post-title-${index}`}>{post.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4" data-testid={`blog-post-excerpt-${index}`}>
                      {post.excerpt}
                    </p>
                    <Button variant="link" className="text-primary hover:underline p-0 text-sm" data-testid={`blog-post-read-more-${index}`}>
                      Read More
                      <ArrowRight className="ml-2" size={14} />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                View All Articles
                <ExternalLink className="ml-2" size={16} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4" data-testid="newsletter-title">Stay Updated</h2>
            <p className="text-xl text-muted-foreground mb-8" data-testid="newsletter-subtitle">
              Get the latest insights on web development, design trends, and business growth delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                data-testid="newsletter-email"
              />
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3">
                Subscribe
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              No spam, unsubscribe at any time. We respect your privacy.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}



