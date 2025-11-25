import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, Clock, Share2, Bookmark } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const ArticleDuotoneGuide = () => {
  useEffect(() => {
    // Update page title and meta description for SEO
    document.title = "The Art of Duotone Photography: A Complete Guide | Brave Pink Generator";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Master duotone photography with this comprehensive guide. Learn professional techniques, color theory, and creative tips for stunning pink and green duotone effects in 2025.');
    }

    // Add structured data for the article
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "The Art of Duotone Photography: A Complete Guide",
      "description": "Master duotone photography with this comprehensive guide covering techniques, color theory, and creative tips for stunning visual effects.",
      "author": {
        "@type": "Person",
        "name": "Sarah Chen"
      },
      "datePublished": "2024-12-28T10:00:00Z",
      "dateModified": "2024-12-28T10:00:00Z",
      "publisher": {
        "@type": "Organization",
        "name": "Brave Pink Generator",
        "logo": {
          "@type": "ImageObject",
          "url": "https://bravepinkgenerator.net/favicon.ico"
        }
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://bravepinkgenerator.net/blog/art-of-duotone-photography-guide"
      },
      "image": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop",
      "wordCount": 2500,
      "articleSection": "Photography",
      "keywords": "duotone photography, photo editing, color theory, creative photography, visual effects"
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      // Cleanup
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-surface">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Navigation */}
        <div className="mb-6">
          <Button asChild variant="ghost" className="mb-4">
            <Link to="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>
          </Button>
        </div>

        {/* Article Header */}
        <header className="mb-12">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">TUTORIAL</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-6 leading-tight">
              The Art of Duotone Photography: A Complete Guide
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6">
              Discover the history, techniques, and creative possibilities of duotone effects in photography. Learn how pink and green color combinations can transform your images into stunning visual masterpieces.
            </p>
          </div>

          {/* Article Meta */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground mb-8">
            <div className="flex items-center space-x-2">
              <User className="h-4 w-4" />
              <span>Sarah Chen</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>December 28, 2024</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4" />
              <span>8 min read</span>
            </div>
          </div>

          {/* Social Actions */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <Bookmark className="h-4 w-4 mr-2" />
              Save
            </Button>
          </div>

          {/* Featured Image */}
          <div className="relative rounded-lg overflow-hidden shadow-lg mb-8">
            <img
              src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=600&fit=crop"
              alt="Professional photographer working with duotone effects on a computer, showing pink and green color adjustments"
              className="w-full h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </header>

        {/* Article Content */}
        <article className="prose prose-lg max-w-none">
          <Card className="p-8 shadow-card mb-8">
            <h2 className="text-2xl font-bold mb-6">What is Duotone Photography?</h2>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Duotone photography is a powerful artistic technique that transforms images using just two colors to create depth, mood, and visual impact. Originally developed in the printing industry as a cost-effective method for producing rich, tonal images with limited color palettes, duotone has evolved into a sophisticated digital art form that photographers and designers use to create striking visual narratives.
            </p>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              At its core, duotone replaces the traditional grayscale tones of an image with a carefully selected two-color gradient. The darkest areas of your image take on one color (typically darker), while the lightest areas adopt the second color (usually lighter). The magic happens in the midtones, where these colors blend seamlessly to create a cohesive, atmospheric effect that can dramatically alter the emotional impact of your photograph.
            </p>

            <div className="bg-muted/50 p-6 rounded-lg mb-6">
              <h3 className="font-bold mb-3">Why Duotone Works So Well</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li><strong>Emotional Impact:</strong> Two-color schemes can evoke specific moods more powerfully than full-color images</li>
                <li><strong>Brand Consistency:</strong> Perfect for maintaining brand color schemes across marketing materials</li>
                <li><strong>Visual Cohesion:</strong> Creates a unified look across multiple images in a series</li>
                <li><strong>Artistic Expression:</strong> Allows photographers to move beyond realistic representation into creative interpretation</li>
              </ul>
            </div>
          </Card>

          <Card className="p-8 shadow-card mb-8">
            <h2 className="text-2xl font-bold mb-6">The Psychology of Pink and Green Duotones</h2>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              The combination of pink and green in duotone photography isn't just aesthetically pleasing—it's psychologically powerful. These complementary colors create a natural tension and harmony that draws viewers into your images and holds their attention.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-pink-50 dark:bg-pink-900/20 p-6 rounded-lg">
                <h3 className="font-bold text-pink-700 dark:text-pink-300 mb-3">Pink Psychology</h3>
                <ul className="text-sm space-y-2">
                  <li>• Represents warmth, comfort, and nurturing</li>
                  <li>• Evokes feelings of romance and tenderness</li>
                  <li>• Associated with creativity and playfulness</li>
                  <li>• Can suggest youth and innocence</li>
                </ul>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg">
                <h3 className="font-bold text-green-700 dark:text-green-300 mb-3">Green Psychology</h3>
                <ul className="text-sm space-y-2">
                  <li>• Symbolizes nature, growth, and renewal</li>
                  <li>• Conveys balance and harmony</li>
                  <li>• Associated with prosperity and abundance</li>
                  <li>• Represents freshness and vitality</li>
                </ul>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              When pink and green work together in a duotone effect, they create a dynamic visual experience that feels both contemporary and timeless. This combination is particularly effective in fashion photography, lifestyle imagery, and artistic portraits where you want to convey both sophistication and approachability.
            </p>
          </Card>

          <Card className="p-8 shadow-card mb-8">
            <h2 className="text-2xl font-bold mb-6">Essential Techniques for Perfect Duotones</h2>
            
            <h3 className="text-xl font-semibold mb-4">1. The Gradient Map Method (Professional Standard)</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              The gradient map technique is considered the gold standard for creating duotone effects because it offers precise control over how colors are applied across different tonal ranges. Here's how to master this technique:
            </p>

            <div className="bg-muted/30 p-6 rounded-lg mb-6">
              <h4 className="font-semibold mb-3">Step-by-Step Process:</h4>
              <ol className="list-decimal list-inside space-y-3 text-muted-foreground">
                <li><strong>Start with a high-contrast image:</strong> Duotones work best on photos with clear distinctions between light and dark areas</li>
                <li><strong>Create a gradient map adjustment layer:</strong> This preserves your original image while allowing non-destructive editing</li>
                <li><strong>Set your shadow color (left side of gradient):</strong> Choose your darker color—typically a deep pink or magenta</li>
                <li><strong>Set your highlight color (right side of gradient):</strong> Select your lighter color—usually a soft green or mint</li>
                <li><strong>Fine-tune the midtones:</strong> Add intermediate color stops to control the transition between your two main colors</li>
                <li><strong>Adjust blend modes:</strong> Experiment with "Soft Light" or "Overlay" for more subtle effects</li>
              </ol>
            </div>

            <h3 className="text-xl font-semibold mb-4">2. Browser-Based Processing with Brave Pink Generator</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              For photographers who prioritize privacy and convenience, browser-based tools like Brave Pink Generator offer professional-quality duotone processing without the need for complex software installations. The advantage of local processing means your images never leave your device, ensuring complete privacy while delivering stunning results.
            </p>

            <div className="bg-gradient-to-r from-primary/5 to-secondary/5 p-6 rounded-lg mb-6">
              <h4 className="font-semibold mb-3">Benefits of Browser-Based Processing:</h4>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Instant processing without file uploads or downloads</li>
                <li>Complete privacy protection—your photos never leave your browser</li>
                <li>Cross-platform compatibility on any device</li>
                <li>No software installations or subscriptions required</li>
                <li>Real-time preview of adjustments</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold mb-4">3. Advanced Color Theory Application</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Understanding color theory elevates your duotone work from basic filtering to sophisticated visual storytelling. The key is to consider not just how colors look together, but how they interact with the existing tonal structure of your image.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h4 className="font-semibold mb-3">Complementary Color Strategies</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Pink and green sit opposite each other on the color wheel, creating natural visual tension that makes images pop. Use this to your advantage by:
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Placing pink tones in shadow areas for warmth</li>
                  <li>• Using green in highlights for freshness</li>
                  <li>• Balancing saturation to avoid overwhelming effects</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Tonal Mapping Considerations</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Different subjects require different approaches to tonal mapping:
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Portraits: Softer transitions preserve skin texture</li>
                  <li>• Landscapes: Higher contrast enhances drama</li>
                  <li>• Architecture: Precise mapping maintains geometric clarity</li>
                </ul>
              </div>
            </div>
          </Card>

          <Card className="p-8 shadow-card mb-8">
            <h2 className="text-2xl font-bold mb-6">Creative Applications and Modern Trends</h2>
            
            <h3 className="text-xl font-semibold mb-4">Social Media and Digital Marketing</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              In 2025, duotone effects have become a cornerstone of social media visual strategy. Instagram, TikTok, and Pinterest users gravitate toward the striking, unified aesthetic that duotone provides. The technique works particularly well for:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              <div className="bg-muted/30 p-4 rounded-lg">
                <h4 className="font-medium mb-2">Fashion & Lifestyle</h4>
                <p className="text-sm text-muted-foreground">Creates cohesive feed aesthetics that strengthen brand identity and visual storytelling.</p>
              </div>
              <div className="bg-muted/30 p-4 rounded-lg">
                <h4 className="font-medium mb-2">Product Photography</h4>
                <p className="text-sm text-muted-foreground">Makes products stand out while maintaining consistent brand color schemes across catalogs.</p>
              </div>
              <div className="bg-muted/30 p-4 rounded-lg">
                <h4 className="font-medium mb-2">Event Documentation</h4>
                <p className="text-sm text-muted-foreground">Unifies diverse lighting conditions and locations under a single artistic vision.</p>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-4">Print and Publication Design</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Traditional print applications for duotone remain relevant in 2025, particularly in high-end publications and art books. The technique's origins in cost-effective printing have evolved into a deliberate aesthetic choice that signals sophistication and artistic intent.
            </p>

            <h3 className="text-xl font-semibold mb-4">AI-Enhanced Duotone Processing</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              The integration of artificial intelligence into photo processing workflows has revolutionized duotone creation. Modern AI tools can analyze image content and suggest optimal color combinations based on subject matter, composition, and intended mood. However, the artistic eye remains irreplaceable for making final creative decisions.
            </p>
          </Card>

          <Card className="p-8 shadow-card mb-8">
            <h2 className="text-2xl font-bold mb-6">Professional Tips for Outstanding Results</h2>
            
            <div className="space-y-6">
              <div className="border-l-4 border-primary pl-6">
                <h3 className="font-semibold mb-2">Choose the Right Source Image</h3>
                <p className="text-muted-foreground">
                  Not all images work well with duotone treatment. Look for photos with clear tonal separation, interesting textures, and strong compositional elements. High-contrast black and white images often translate beautifully to duotone, while low-contrast or heavily detailed images may lose impact.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-6">
                <h3 className="font-semibold mb-2">Master Subtle Adjustments</h3>
                <p className="text-muted-foreground">
                  The most effective duotones often appear effortless. Avoid oversaturated colors that scream "filtered." Instead, use gentle color application that enhances the image's natural mood. Consider reducing the opacity of your duotone effect to let some of the original image character show through.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-6">
                <h3 className="font-semibold mb-2">Consider Your Output Medium</h3>
                <p className="text-muted-foreground">
                  Colors appear differently on screens versus print. If your duotones will be printed, ensure your color choices translate well to CMYK color space. For digital display, consider how your colors will appear on various screen types and in different lighting conditions.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-6">
                <h3 className="font-semibold mb-2">Build a Cohesive Series</h3>
                <p className="text-muted-foreground">
                  Duotone effects work exceptionally well when applied consistently across a series of images. Develop a signature color palette and stick to it across projects to build recognition and artistic cohesion in your work.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-8 shadow-card">
            <h2 className="text-2xl font-bold mb-6">Conclusion: Embracing the Duotone Revolution</h2>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Duotone photography represents more than just a trendy filter—it's a return to the fundamental principles of visual storytelling through color. By mastering the technical aspects while developing your artistic voice, you can create images that not only capture attention but also communicate emotion and meaning in powerful ways.
            </p>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              The pink and green color combination offers endless creative possibilities, from subtle, sophisticated applications to bold, graphic statements. Whether you're working with traditional photo editing software or modern browser-based tools, the key to successful duotone photography lies in understanding both the technical process and the artistic vision behind each image.
            </p>

            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-6 rounded-lg">
              <p className="font-medium mb-3">Ready to Start Your Duotone Journey?</p>
              <p className="text-muted-foreground mb-4">
                Try creating your own pink and green duotone effects with our privacy-first browser-based editor. No uploads, no registration—just pure creative freedom.
              </p>
              <Button asChild>
                <Link to="/">Start Creating Now</Link>
              </Button>
            </div>
          </Card>
        </article>

        {/* Author Bio */}
        <Card className="p-6 shadow-card mt-12">
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 bg-gradient-duotone rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">SC</span>
            </div>
            <div>
              <h3 className="font-bold mb-2">Sarah Chen</h3>
              <p className="text-muted-foreground text-sm mb-3">
                Professional photographer and digital artist specializing in creative color techniques and visual storytelling. 
                With over 8 years of experience in fashion and commercial photography, Sarah combines technical expertise with 
                artistic vision to help photographers discover new creative possibilities.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-sm text-primary hover:underline">Portfolio</a>
                <a href="#" className="text-sm text-primary hover:underline">Instagram</a>
                <a href="#" className="text-sm text-primary hover:underline">More Articles</a>
              </div>
            </div>
          </div>
        </Card>

        {/* Related Articles */}
        <Card className="p-6 shadow-card mt-8">
          <h3 className="text-xl font-bold mb-4">Related Articles</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/blog/privacy-first-photo-editing-browser-tools" className="block p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
              <h4 className="font-medium mb-2">Privacy-First Photo Editing: Why Browser-Based Tools Matter</h4>
              <p className="text-sm text-muted-foreground">Understanding the importance of local photo processing...</p>
            </Link>
            <Link to="/blog/color-theory-pink-green-digital-art" className="block p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
              <h4 className="font-medium mb-2">Color Theory in Digital Art: Pink and Green Combinations</h4>
              <p className="text-sm text-muted-foreground">Explore the psychology and visual impact of complementary colors...</p>
            </Link>
          </div>
        </Card>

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
              <Link to="/blog" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Blog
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

export default ArticleDuotoneGuide;