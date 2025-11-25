import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, Clock, Share2, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

const ArticleDuotone = () => {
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

        <main className="space-y-8">
          {/* Article Header */}
          <header className="text-center space-y-6">
            <div className="space-y-4">
              <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded">
                TUTORIAL
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                The Art of Duotone Photography: A Complete Guide
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Discover the history, techniques, and creative possibilities of duotone effects in photography. 
                Learn how pink and green color combinations can transform your images into striking artistic statements.
              </p>
            </div>

            <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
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
          </header>

          {/* Featured Image Placeholder */}
          <Card className="p-8 bg-gradient-to-r from-pink-500/20 to-green-500/20">
            <div className="text-center text-muted-foreground">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-pink-500 to-green-500 rounded-full flex items-center justify-center">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <p>Featured Image: Examples of stunning duotone effects</p>
            </div>
          </Card>

          {/* Article Content */}
          <article className="prose prose-gray max-w-none">
            <Card className="p-6 sm:p-8 shadow-card">
              <div className="space-y-6">
                <section>
                  <h2 className="text-2xl font-bold mb-4">What is Duotone Photography?</h2>
                  <p className="text-muted-foreground mb-4">
                    Duotone photography is a powerful artistic technique that transforms full-color images into striking two-tone compositions. 
                    Originally developed in the printing industry, duotone effects create dramatic visual impact by reducing an image to just 
                    two colors while maintaining rich tonal depth and contrast.
                  </p>
                  <p className="text-muted-foreground mb-4">
                    The technique works by mapping the highlights and shadows of an image to different colors, creating a unique aesthetic 
                    that can evoke specific moods and emotions. Pink and green combinations, in particular, offer a modern, vibrant look 
                    that's become increasingly popular in digital art and social media.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold mb-4">The History Behind Duotone</h2>
                  <p className="text-muted-foreground mb-4">
                    Duotone effects have their roots in traditional print media, where they were used to add visual interest to newspapers 
                    and magazines while keeping printing costs manageable. By using only two ink colors instead of full four-color process printing, 
                    publishers could create eye-catching images without breaking the budget.
                  </p>
                  <p className="text-muted-foreground mb-4">
                    In the digital age, duotone has evolved from a cost-saving measure to an artistic choice. Photographers and designers now 
                    use duotone effects to create mood, establish brand identity, and make images stand out in crowded visual spaces.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold mb-4">Why Pink and Green Work So Well Together</h2>
                  <p className="text-muted-foreground mb-4">
                    Pink and green create a complementary color relationship that's both visually striking and emotionally engaging. 
                    This color combination offers several advantages:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
                    <li><strong>High Contrast:</strong> The warm pink tones contrast beautifully with cool green highlights</li>
                    <li><strong>Modern Appeal:</strong> This combination feels fresh and contemporary</li>
                    <li><strong>Versatility:</strong> Works well with portraits, landscapes, and abstract imagery</li>
                    <li><strong>Emotional Impact:</strong> Pink suggests warmth and energy while green implies nature and growth</li>
                    <li><strong>Social Media Ready:</strong> These colors perform well on Instagram, TikTok, and other platforms</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold mb-4">Technical Considerations for Duotone Effects</h2>
                  <p className="text-muted-foreground mb-4">
                    Creating effective duotone images requires understanding how the technique maps tonal values to colors:
                  </p>
                  <div className="bg-muted p-4 rounded-lg mb-4">
                    <h3 className="font-semibold mb-2">Key Technical Points:</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      <li>Shadows typically receive the darker color (often pink in our case)</li>
                      <li>Highlights get the lighter color (green for our palette)</li>
                      <li>Mid-tones create a blend between the two colors</li>
                      <li>High contrast images generally work better than low contrast ones</li>
                      <li>Consider the original image's composition when choosing color mapping</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold mb-4">Best Practices for Duotone Photography</h2>
                  <p className="text-muted-foreground mb-4">
                    To get the most impact from your duotone images, consider these professional tips:
                  </p>

                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">1. Start with Strong Source Images</h3>
                      <p className="text-sm text-muted-foreground">
                        Images with clear subjects, good contrast, and interesting compositions work best. 
                        Portraits, architectural photography, and nature scenes are excellent candidates.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">2. Consider Your Audience</h3>
                      <p className="text-sm text-muted-foreground">
                        Different color combinations evoke different responses. Pink and green feels energetic and modern, 
                        perfect for lifestyle brands, fashion, and creative industries.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">3. Maintain Readability</h3>
                      <p className="text-sm text-muted-foreground">
                        Ensure important details remain visible after the duotone effect is applied. 
                        Test your images at different sizes to ensure they work across all use cases.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">4. Experiment with Intensity</h3>
                      <p className="text-sm text-muted-foreground">
                        Not every duotone needs to be extreme. Subtle applications can be just as effective 
                        and may be more appropriate for certain contexts.
                      </p>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold mb-4">Creative Applications and Use Cases</h2>
                  <p className="text-muted-foreground mb-4">
                    Duotone effects have found their way into numerous creative applications:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-muted p-4 rounded-lg">
                      <h3 className="font-semibold mb-2">Brand Identity</h3>
                      <p className="text-sm text-muted-foreground">
                        Companies use duotone photography to create consistent visual branding across marketing materials.
                      </p>
                    </div>
                    <div className="bg-muted p-4 rounded-lg">
                      <h3 className="font-semibold mb-2">Social Media</h3>
                      <p className="text-sm text-muted-foreground">
                        Duotone images stand out in crowded social feeds and create cohesive Instagram themes.
                      </p>
                    </div>
                    <div className="bg-muted p-4 rounded-lg">
                      <h3 className="font-semibold mb-2">Print Design</h3>
                      <p className="text-sm text-muted-foreground">
                        Magazines, posters, and brochures use duotone for cost-effective yet striking visuals.
                      </p>
                    </div>
                    <div className="bg-muted p-4 rounded-lg">
                      <h3 className="font-semibold mb-2">Web Design</h3>
                      <p className="text-sm text-muted-foreground">
                        Websites use duotone hero images to create memorable first impressions.
                      </p>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold mb-4">Privacy-First Editing with Browser Tools</h2>
                  <p className="text-muted-foreground mb-4">
                    One of the advantages of modern duotone editing tools is the ability to process images locally in your browser. 
                    This approach offers several benefits:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
                    <li>Your photos never leave your device</li>
                    <li>No server processing means faster results</li>
                    <li>No account registration required</li>
                    <li>Works offline once loaded</li>
                    <li>Complete control over your creative work</li>
                  </ul>
                  <p className="text-muted-foreground mb-4">
                    Tools like Brave Pink Generator exemplify this privacy-first approach, allowing you to experiment with 
                    duotone effects while maintaining complete control over your images.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold mb-4">Getting Started Today</h2>
                  <p className="text-muted-foreground mb-4">
                    Ready to experiment with duotone photography? Here's how to begin:
                  </p>
                  <ol className="list-decimal list-inside space-y-2 text-muted-foreground mb-4">
                    <li>Choose images with good contrast and interesting subjects</li>
                    <li>Start with subtle effects before trying extreme color combinations</li>
                    <li>Use privacy-focused tools that process images locally</li>
                    <li>Experiment with different color mappings</li>
                    <li>Save variations and compare results</li>
                    <li>Consider the context where your images will be used</li>
                  </ol>
                  <p className="text-muted-foreground">
                    Remember, duotone photography is about artistic expression. Don't be afraid to experiment and 
                    develop your own unique style with this versatile technique.
                  </p>
                </section>
              </div>
            </Card>
          </article>

          {/* Article Footer */}
          <Card className="p-6 shadow-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold">
                  SC
                </div>
                <div>
                  <p className="font-semibold">Sarah Chen</p>
                  <p className="text-sm text-muted-foreground">Photography enthusiast and digital artist</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
            </div>
          </Card>

          {/* Related Articles */}
          <Card className="p-6 shadow-card">
            <h2 className="text-xl font-bold mb-4">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-muted rounded-lg hover:bg-primary/10 transition-colors cursor-pointer">
                <h3 className="font-semibold mb-2">Privacy-First Photo Editing</h3>
                <p className="text-sm text-muted-foreground">Learn why browser-based editing tools matter for your privacy.</p>
              </div>
              <div className="p-4 bg-muted rounded-lg hover:bg-primary/10 transition-colors cursor-pointer">
                <h3 className="font-semibold mb-2">Color Theory in Digital Art</h3>
                <p className="text-sm text-muted-foreground">Explore the psychology of pink and green color combinations.</p>
              </div>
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
              <Link to="/blog" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Blog
              </Link>
              <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </nav>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2025 Brave Pink Generator. All rights reserved.
          </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
      </div>
    </div>
  );
};

export default ArticleDuotone;