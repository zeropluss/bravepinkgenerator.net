import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, ArrowRight, Camera, Palette, Shield, Smartphone, Instagram, Accessibility } from "lucide-react";
import { Link } from "react-router-dom";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Accessible Photo Editing: Designing Inclusive Creative Tools for Everyone",
      excerpt: "Discover how accessible design principles are transforming photo editing tools, making creative expression available to users of all abilities. Learn about color-blind friendly features and universal design.",
      author: "Dr. Jamie Williams",
      date: "January 8, 2025",
      readTime: "12 min read",
      category: "Accessibility",
      icon: <Accessibility className="h-4 w-4" />,
      slug: "accessible-photo-editing-inclusive-design"
    },
    {
      id: 2,
      title: "Social Media Photo Editing Trends: What's Driving Engagement in 2025",
      excerpt: "Discover the viral photo editing trends that are dominating social media platforms in 2025, from AI-powered aesthetic filters to platform-specific optimization strategies that guarantee maximum engagement.",
      author: "Alex Morgan",
      date: "January 5, 2025",
      readTime: "11 min read",
      category: "Social Media",
      icon: <Instagram className="h-4 w-4" />,
      slug: "social-media-photo-editing-trends-2025"
    },
    {
      id: 3,
      title: "Mobile Photography Trends 2025: The Future of Phone Camera Editing",
      excerpt: "Explore the cutting-edge mobile photography trends shaping 2025, from AI-powered editing to computational photography and the revolutionary rise of browser-based photo editing tools.",
      author: "Sarah Chen",
      date: "January 2, 2025",
      readTime: "12 min read",
      category: "Mobile Photography",
      icon: <Smartphone className="h-4 w-4" />,
      slug: "mobile-photography-trends-2025"
    },
    {
      id: 4,
      title: "The Art of Duotone Photography: A Complete Guide",
      excerpt: "Discover the history, techniques, and creative possibilities of duotone effects in photography. Learn how pink and green color combinations can transform your images.",
      author: "Sarah Chen",
      date: "December 28, 2024",
      readTime: "8 min read",
      category: "Tutorial",
      icon: <Palette className="h-4 w-4" />,
      slug: "art-of-duotone-photography-guide"
    },
    {
      id: 5,
      title: "Privacy-First Photo Editing: Why Browser-Based Tools Matter",
      excerpt: "Understanding the importance of local photo processing and how browser-based editors protect your privacy while delivering professional results.",
      author: "Mike Rodriguez",
      date: "December 25, 2024", 
      readTime: "6 min read",
      category: "Privacy",
      icon: <Shield className="h-4 w-4" />,
      slug: "privacy-first-photo-editing-browser-tools"
    },
    {
      id: 6,
      title: "Color Theory in Digital Art: Pink and Green Combinations",
      excerpt: "Explore the psychology and visual impact of pink and green color schemes in digital art and photography. Tips for creating stunning contrast.",
      author: "Emma Thompson",
      date: "December 22, 2024",
      readTime: "10 min read", 
      category: "Color Theory",
      icon: <Camera className="h-4 w-4" />,
      slug: "color-theory-pink-green-digital-art"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-surface">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Navigation */}
        <div className="mb-6">
          <Button asChild variant="ghost" className="mb-4">
            <Link to="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Editor
            </Link>
          </Button>
        </div>

        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-4">
            Photo Editing Blog
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Learn about duotone photography, privacy-focused editing, color theory, and creative techniques.
          </p>
        </header>

        <main className="space-y-8">
          {/* Featured Article */}
          <Card className="p-6 sm:p-8 shadow-card border-l-4 border-l-primary">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">FEATURED</span>
            </div>
            <article>
              <Link to={`/blog/${blogPosts[0].slug}`}>
                <h2 className="text-2xl font-bold mb-3 hover:text-primary transition-colors cursor-pointer">
                  {blogPosts[0].title}
                </h2>
              </Link>
              <p className="text-muted-foreground mb-4">{blogPosts[0].excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <User className="h-4 w-4" />
                    <span>{blogPosts[0].author}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{blogPosts[0].date}</span>
                  </div>
                  <span>•</span>
                  <span>{blogPosts[0].readTime}</span>
                </div>
                <Button variant="ghost" size="sm" asChild>
                  <Link to={`/blog/${blogPosts[0].slug}`}>
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </article>
          </Card>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogPosts.slice(1).map((post) => (
              <Card key={post.id} className="p-6 shadow-card hover:shadow-lg transition-shadow">
                <article>
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="text-primary">{post.icon}</div>
                    <span className="text-xs font-semibold text-primary">{post.category.toUpperCase()}</span>
                  </div>
                  <Link to={`/blog/${post.slug}`}>
                    <h3 className="text-lg font-bold mb-3 hover:text-primary transition-colors cursor-pointer line-clamp-2">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <User className="h-3 w-3" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{post.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{post.readTime}</span>
                      <Button variant="ghost" size="sm" asChild>
                        <Link to={`/blog/${post.slug}`}>
                          Read More <ArrowRight className="ml-1 h-3 w-3" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </article>
              </Card>
            ))}
          </div>

          {/* Categories */}
          <Card className="p-6 sm:p-8 shadow-card">
            <h2 className="text-xl font-bold mb-4">Popular Categories</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-muted rounded-lg hover:bg-primary/10 transition-colors cursor-pointer">
                <Palette className="h-8 w-8 mx-auto mb-2 text-primary" />
                <h3 className="font-semibold text-sm mb-1">Tutorials</h3>
                <p className="text-xs text-muted-foreground">Step-by-step guides</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg hover:bg-primary/10 transition-colors cursor-pointer">
                <Shield className="h-8 w-8 mx-auto mb-2 text-primary" />
                <h3 className="font-semibold text-sm mb-1">Privacy</h3>
                <p className="text-xs text-muted-foreground">Secure editing tips</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg hover:bg-primary/10 transition-colors cursor-pointer">
                <Camera className="h-8 w-8 mx-auto mb-2 text-primary" />
                <h3 className="font-semibold text-sm mb-1">Photography</h3>
                <p className="text-xs text-muted-foreground">Creative techniques</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg hover:bg-primary/10 transition-colors cursor-pointer">
                <Palette className="h-8 w-8 mx-auto mb-2 text-primary" />
                <h3 className="font-semibold text-sm mb-1">Color Theory</h3>
                <p className="text-xs text-muted-foreground">Design principles</p>
              </div>
            </div>
          </Card>

          {/* Newsletter Signup */}
          <Card className="p-6 sm:p-8 shadow-card bg-gradient-to-r from-primary/5 to-secondary/5">
            <div className="text-center max-w-md mx-auto">
              <h2 className="text-xl font-bold mb-3">Stay Updated</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Get the latest tips on photo editing, privacy, and creative techniques delivered to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button>Subscribe</Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                No spam, unsubscribe anytime. Read our privacy policy.
              </p>
            </div>
          </Card>
        </main>

        {/* Footer */}
        <footer className="text-center mt-12 pt-8 border-t border-border">
          <div className="mb-6">
            <nav className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-4">
              <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
              <Link to="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </nav>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2025 Brave Pink Generator. All rights reserved. Privacy-first photo editing.
          </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
      </div>
    </div>
  );
};

export default Blog;