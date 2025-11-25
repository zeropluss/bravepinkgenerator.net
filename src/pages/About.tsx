import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Users, Target, Shield, Lightbulb } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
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
            About Brave Pink Generator
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your privacy-first photo editor for creating stunning duotone effects with beautiful pink and green color combinations.
          </p>
        </header>

        {/* Main content */}
        <main className="space-y-8">
          {/* Mission */}
          <Card className="p-6 sm:p-8 shadow-card">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                <p className="text-muted-foreground mb-4">
                  At Brave Pink Generator, we believe that powerful photo editing tools should be accessible to everyone while respecting your privacy. 
                  Our mission is to provide a professional-grade duotone photo editor that works entirely in your browser, ensuring your photos never leave your device.
                </p>
                <p className="text-muted-foreground">
                  We specialize in creating beautiful pink and green duotone effects that give your photos a unique, artistic look. Whether you're a 
                  professional photographer, social media enthusiast, or creative individual, our tool empowers you to transform ordinary photos into 
                  extraordinary visual experiences.
                </p>
              </div>
            </div>
          </Card>

          {/* What We Do */}
          <Card className="p-6 sm:p-8 shadow-card">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Lightbulb className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">What We Do</h2>
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold mb-2">Privacy-First Photo Editing</h3>
                    <p className="text-muted-foreground">
                      All processing happens locally in your browser using advanced web technologies. Your photos are never uploaded to our servers, 
                      ensuring complete privacy and security.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Professional Duotone Effects</h3>
                    <p className="text-muted-foreground">
                      Create stunning duotone images with our carefully crafted pink and green color palette. Our algorithm analyzes your photos 
                      and applies the perfect balance of highlights and shadows.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Instant Processing</h3>
                    <p className="text-muted-foreground">
                      Experience real-time photo processing with our optimized algorithms. See your changes instantly and export high-quality 
                      results in seconds.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Color-Blind Friendly</h3>
                    <p className="text-muted-foreground">
                      Our interface includes accessibility features and color options that ensure everyone can enjoy creating beautiful duotone images, 
                      regardless of color perception differences.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Privacy & Security */}
          <Card className="p-6 sm:p-8 shadow-card">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Privacy & Security</h2>
                <p className="text-muted-foreground mb-4">
                  Your privacy is our top priority. Unlike cloud-based photo editors that upload your personal photos to remote servers, 
                  Brave Pink Generator processes everything locally on your device. This means:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Your photos never leave your device</li>
                  <li>No server uploads or data collection</li>
                  <li>Complete control over your creative work</li>
                  <li>No account registration required</li>
                  <li>Works offline after initial page load</li>
                  <li>Open source technology you can trust</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Technology */}
          <Card className="p-6 sm:p-8 shadow-card">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Our Technology</h2>
                <p className="text-muted-foreground mb-4">
                  Brave Pink Generator is built using cutting-edge web technologies to deliver a seamless, fast, and reliable photo editing experience:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold mb-2">Modern Web Standards</h3>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• HTML5 Canvas API</li>
                      <li>• WebGL acceleration</li>
                      <li>• Progressive Web App</li>
                      <li>• Responsive design</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Performance Optimized</h3>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Real-time processing</li>
                      <li>• Memory efficient</li>
                      <li>• Mobile friendly</li>
                      <li>• Cross-platform support</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Contact CTA */}
          <Card className="p-6 sm:p-8 shadow-card text-center">
            <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
            <p className="text-muted-foreground mb-6">
              Have questions, feedback, or suggestions? We'd love to hear from you and help improve your photo editing experience.
            </p>
            <Button asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </Card>
        </main>

        {/* Footer */}
        <footer className="text-center mt-12 pt-8 border-t border-border">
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

export default About;