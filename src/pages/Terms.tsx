import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText, Shield, Users, AlertTriangle, Scale } from "lucide-react";
import { Link } from "react-router-dom";

const Terms = () => {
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
            Terms of Service
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Please read these terms carefully before using our duotone photo editing service.
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            Last updated: January 1, 2025
          </p>
        </header>

        <main className="space-y-8">
          {/* Acceptance of Terms */}
          <Card className="p-6 sm:p-8 shadow-card">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Acceptance of Terms</h2>
                <p className="text-muted-foreground mb-4">
                  By accessing and using Brave Pink Generator ("Service"), you accept and agree to be bound by the terms and provision of this agreement. 
                  These Terms of Service ("Terms") govern your use of our website and services.
                </p>
                <p className="text-muted-foreground">
                  If you do not agree to abide by the above, please do not use this service.
                </p>
              </div>
            </div>
          </Card>

          {/* Description of Service */}
          <Card className="p-6 sm:p-8 shadow-card">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Description of Service</h2>
                <p className="text-muted-foreground mb-4">
                  Brave Pink Generator is a privacy-first, browser-based photo editing tool that specializes in creating duotone effects with pink and green color schemes. 
                  Our service includes:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Local, in-browser photo processing</li>
                  <li>Duotone image effects and filters</li>
                  <li>Color customization options</li>
                  <li>High-quality image export functionality</li>
                  <li>Mobile and desktop compatibility</li>
                  <li>Privacy-focused design with no data collection</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* User Responsibilities */}
          <Card className="p-6 sm:p-8 shadow-card">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">User Responsibilities</h2>
                <p className="text-muted-foreground mb-4">
                  By using our service, you agree to:
                </p>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Acceptable Use</h3>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                      <li>Use the service only for lawful purposes</li>
                      <li>Respect intellectual property rights</li>
                      <li>Not attempt to reverse engineer or copy our software</li>
                      <li>Not interfere with the service's operation</li>
                      <li>Not upload malicious content or viruses</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Content Guidelines</h3>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                      <li>Only upload images you own or have permission to use</li>
                      <li>Do not process inappropriate, offensive, or illegal content</li>
                      <li>Respect privacy of individuals in photos</li>
                      <li>Comply with applicable copyright and trademark laws</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Technical Requirements</h3>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                      <li>Use a modern, supported web browser</li>
                      <li>Maintain adequate device storage and memory</li>
                      <li>Ensure stable internet connection for initial loading</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Intellectual Property */}
          <Card className="p-6 sm:p-8 shadow-card">
            <h2 className="text-2xl font-bold mb-4">Intellectual Property Rights</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Our Property</h3>
                <p className="text-muted-foreground text-sm">
                  All content, features, and functionality of Brave Pink Generator, including but not limited to text, graphics, logos, software, and design, 
                  are owned by us and are protected by copyright, trademark, and other intellectual property laws.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Your Content</h3>
                <p className="text-muted-foreground text-sm">
                  You retain all rights to images you upload and process through our service. We do not claim ownership of your content. 
                  Since processing happens locally in your browser, we never receive or store your images.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">License to Use</h3>
                <p className="text-muted-foreground text-sm">
                  We grant you a limited, non-exclusive, non-transferable license to use our service for personal and commercial purposes, 
                  subject to these Terms of Service.
                </p>
              </div>
            </div>
          </Card>

          {/* Privacy and Data */}
          <Card className="p-6 sm:p-8 shadow-card">
            <h2 className="text-2xl font-bold mb-4">Privacy and Data Protection</h2>
            <div className="space-y-3">
              <p className="text-muted-foreground text-sm">
                Our commitment to privacy is fundamental to our service:
              </p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                <li>All photo processing occurs locally in your browser</li>
                <li>We never upload, store, or access your images</li>
                <li>No personal data is required to use our service</li>
                <li>Analytics are anonymous and aggregated</li>
              </ul>
              <p className="text-muted-foreground text-sm">
                For detailed information, please review our <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>.
              </p>
            </div>
          </Card>

          {/* Disclaimers */}
          <Card className="p-6 sm:p-8 shadow-card">
            <div className="flex items-start space-x-4">
              <div className="bg-amber-100 dark:bg-amber-900/20 p-3 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Disclaimers and Limitations</h2>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Service Availability</h3>
                    <p className="text-muted-foreground text-sm">
                      We strive to maintain high availability but cannot guarantee uninterrupted service. We reserve the right to modify, 
                      suspend, or discontinue any part of our service with or without notice.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">No Warranty</h3>
                    <p className="text-muted-foreground text-sm">
                      The service is provided "as is" without warranties of any kind, either express or implied. We do not warrant that 
                      the service will be error-free, secure, or available at all times.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Limitation of Liability</h3>
                    <p className="text-muted-foreground text-sm">
                      To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, special, or consequential damages 
                      arising from your use of our service.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">User Content Responsibility</h3>
                    <p className="text-muted-foreground text-sm">
                      You are solely responsible for the content you process through our service and any consequences of uploading or processing such content.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Termination */}
          <Card className="p-6 sm:p-8 shadow-card">
            <h2 className="text-2xl font-bold mb-4">Termination</h2>
            <div className="space-y-3">
              <p className="text-muted-foreground text-sm">
                We may terminate or suspend access to our service immediately, without prior notice, for any reason, including breach of these Terms.
              </p>
              <p className="text-muted-foreground text-sm">
                You may discontinue use of our service at any time. Since we don't store user data, termination is as simple as closing your browser.
              </p>
              <p className="text-muted-foreground text-sm">
                Upon termination, your right to use the service will cease immediately, but these Terms will remain in effect regarding past use.
              </p>
            </div>
          </Card>

          {/* Governing Law */}
          <Card className="p-6 sm:p-8 shadow-card">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Scale className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Governing Law</h2>
                <p className="text-muted-foreground mb-4">
                  These Terms shall be interpreted and governed by the laws of the jurisdiction in which our service operates, 
                  without regard to conflict of law principles.
                </p>
                <p className="text-muted-foreground">
                  Any disputes arising from these Terms or your use of our service will be resolved through appropriate legal channels 
                  in the applicable jurisdiction.
                </p>
              </div>
            </div>
          </Card>

          {/* Changes to Terms */}
          <Card className="p-6 sm:p-8 shadow-card">
            <h2 className="text-2xl font-bold mb-4">Changes to Terms</h2>
            <div className="space-y-3">
              <p className="text-muted-foreground text-sm">
                We reserve the right to modify these Terms at any time. Changes will be posted on this page with an updated "Last updated" date.
              </p>
              <p className="text-muted-foreground text-sm">
                Continued use of our service after changes to the Terms constitutes acceptance of the modified terms.
              </p>
              <p className="text-muted-foreground text-sm">
                We encourage you to review these Terms periodically to stay informed about our service terms.
              </p>
            </div>
          </Card>

          {/* Contact Information */}
          <Card className="p-6 sm:p-8 shadow-card">
            <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
            <p className="text-muted-foreground mb-4">
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>Email: legal@bravepinkgenerator.net</p>
              <p>Support: <Link to="/contact" className="text-primary hover:underline">Contact Form</Link></p>
            </div>
          </Card>
        </main>

        {/* Footer */}
        <footer className="text-center mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            By using Brave Pink Generator, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
          </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
      </div>
    </div>
  );
};

export default Terms;