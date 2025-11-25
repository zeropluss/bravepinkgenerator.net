import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Mail, MessageSquare, HelpCircle, Bug } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate form submission
    toast({
      title: "Message sent!",
      description: "Thank you for contacting us. We'll get back to you soon.",
    });

    // Reset form
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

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
            Contact Us
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're here to help! Get in touch with questions, feedback, or support requests.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-6 sm:p-8 shadow-card">
              <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject *</Label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell us more about your question, feedback, or issue..."
                    className="min-h-[120px]"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <Button type="submit" className="w-full sm:w-auto">
                  <Mail className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
              </form>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Contact Methods */}
            <Card className="p-6 shadow-card">
              <h3 className="text-xl font-bold mb-4">Get in Touch</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Mail className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Email Support</p>
                    <p className="text-sm text-muted-foreground">support@bravepinkgenerator.net</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Common Topics */}
            <Card className="p-6 shadow-card">
              <h3 className="text-xl font-bold mb-4">Common Topics</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <HelpCircle className="h-4 w-4 text-primary" />
                  <span className="text-sm">How-to questions</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Bug className="h-4 w-4 text-primary" />
                  <span className="text-sm">Bug reports</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MessageSquare className="h-4 w-4 text-primary" />
                  <span className="text-sm">Feature requests</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-primary" />
                  <span className="text-sm">General feedback</span>
                </div>
              </div>
            </Card>

            {/* FAQ Reference */}
            <Card className="p-6 shadow-card">
              <h3 className="text-xl font-bold mb-4">Before You Contact</h3>
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Looking for quick answers? Check our most frequently asked questions:
                </p>
                <div className="space-y-2">
                  <details className="text-sm">
                    <summary className="font-medium cursor-pointer">How does the privacy protection work?</summary>
                    <p className="text-muted-foreground mt-2">
                      All photo processing happens locally in your browser using HTML5 Canvas API. Your photos are never uploaded to our servers.
                    </p>
                  </details>
                  <details className="text-sm">
                    <summary className="font-medium cursor-pointer">What file formats are supported?</summary>
                    <p className="text-muted-foreground mt-2">
                      We support JPEG, PNG, WebP, and most common image formats. Files are processed and can be exported as high-quality JPEG or PNG.
                    </p>
                  </details>
                  <details className="text-sm">
                    <summary className="font-medium cursor-pointer">Is the tool free to use?</summary>
                    <p className="text-muted-foreground mt-2">
                      Yes! Brave Pink Generator is completely free to use. No registration, subscriptions, or hidden fees.
                    </p>
                  </details>
                  <details className="text-sm">
                    <summary className="font-medium cursor-pointer">Can I use this on mobile devices?</summary>
                    <p className="text-muted-foreground mt-2">
                      Absolutely! Our tool is fully responsive and optimized for mobile devices, tablets, and desktop computers.
                    </p>
                  </details>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            We typically respond to messages within 24-48 hours during business days.
          </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
      </div>
    </div>
  );
};

export default Contact;