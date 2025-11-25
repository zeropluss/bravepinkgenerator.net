import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Eye, Database, Cookie, Globe } from "lucide-react";
import { Link } from "react-router-dom";

const Privacy = () => {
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
            Privacy Policy
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your privacy is our priority. Learn how we protect your data and respect your digital rights.
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            Last updated: January 1, 2025
          </p>
        </header>

        <main className="space-y-8">
          {/* Overview */}
          <Card className="p-6 sm:p-8 shadow-card">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Privacy Overview</h2>
                <p className="text-muted-foreground mb-4">
                  At Brave Pink Generator ("we," "our," or "us"), we believe in transparency and your right to privacy. 
                  This Privacy Policy explains how we collect, use, and protect your information when you use our duotone photo editing service.
                </p>
                <p className="text-muted-foreground">
                  <strong>Key point:</strong> Your photos are processed entirely in your browser and never leave your device. 
                  We do not store, analyze, or have access to your personal images.
                </p>
              </div>
            </div>
          </Card>

          {/* Information We Don't Collect */}
          <Card className="p-6 sm:p-8 shadow-card">
            <div className="flex items-start space-x-4">
              <div className="bg-green-100 dark:bg-green-900/20 p-3 rounded-lg">
                <Eye className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Information We Don't Collect</h2>
                <p className="text-muted-foreground mb-4">
                  Unlike many online services, we take a privacy-first approach. We do NOT collect:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Your photos or images (all processing happens locally)</li>
                  <li>Personal identification information</li>
                  <li>Email addresses or contact information (unless you contact us)</li>
                  <li>Location data</li>
                  <li>Biometric information</li>
                  <li>Financial information</li>
                  <li>User accounts or profiles</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Information We May Collect */}
          <Card className="p-6 sm:p-8 shadow-card">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Database className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Information We May Collect</h2>
                <p className="text-muted-foreground mb-4">
                  We collect minimal, anonymous information to improve our service:
                </p>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Technical Information</h3>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                      <li>Browser type and version</li>
                      <li>Device type (mobile, tablet, desktop)</li>
                      <li>Operating system</li>
                      <li>Screen resolution (for optimization purposes)</li>
                      <li>Performance metrics (loading times, errors)</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Usage Analytics</h3>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                      <li>Pages visited on our website</li>
                      <li>Time spent using the editor</li>
                      <li>Feature usage patterns (anonymous)</li>
                      <li>Error logs (no personal data)</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Contact Information</h3>
                    <p className="text-muted-foreground text-sm">
                      If you contact us through our contact form, we collect your name and email address solely to respond to your inquiry.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Cookies */}
          <Card className="p-6 sm:p-8 shadow-card">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Cookie className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Cookies and Local Storage</h2>
                <p className="text-muted-foreground mb-4">
                  We use cookies and local storage responsibly to enhance your experience:
                </p>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Essential Cookies</h3>
                    <p className="text-muted-foreground text-sm">
                      Required for the website to function properly. These cannot be disabled and include session management and security features.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Preference Cookies</h3>
                    <p className="text-muted-foreground text-sm">
                      Store your settings like color mode preferences (classic vs. color-blind friendly) to improve your user experience.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Analytics Cookies</h3>
                    <p className="text-muted-foreground text-sm">
                      Help us understand how visitors interact with our website through Google Analytics. These are anonymized and can be disabled.
                    </p>
                  </div>
                </div>

                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <p className="text-sm">
                    <strong>Cookie Control:</strong> You can manage cookie preferences through your browser settings. 
                    Disabling certain cookies may limit website functionality.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Third-Party Services */}
          <Card className="p-6 sm:p-8 shadow-card">
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Third-Party Services</h2>
                <p className="text-muted-foreground mb-4">
                  We use select third-party services to operate and improve our website:
                </p>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Google Analytics</h3>
                    <p className="text-muted-foreground text-sm mb-2">
                      We use Google Analytics to understand website usage patterns. This service may use cookies to collect anonymous data about your visit.
                    </p>
                    <p className="text-muted-foreground text-sm">
                      <strong>Opt-out:</strong> You can opt out by installing the 
                      <a href="https://tools.google.com/dlpage/gaoptout" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                        Google Analytics Opt-out Browser Add-on
                      </a>.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Google AdSense</h3>
                    <p className="text-muted-foreground text-sm mb-2">
                      We may display advertisements through Google AdSense. Google may use cookies to serve ads based on your interests.
                    </p>
                    <p className="text-muted-foreground text-sm">
                      <strong>Ad personalization:</strong> You can control ad personalization through your 
                      <a href="https://www.google.com/settings/ads" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                        Google Ads Settings
                      </a>.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Hosting Services</h3>
                    <p className="text-muted-foreground text-sm">
                      Our website is hosted on secure cloud infrastructure. Hosting providers may collect basic server logs for security and maintenance purposes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Data Security */}
          <Card className="p-6 sm:p-8 shadow-card">
            <h2 className="text-2xl font-bold mb-4">Data Security & Retention</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Security Measures</h3>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground text-sm">
                  <li>HTTPS encryption for all data transmission</li>
                  <li>Regular security audits and updates</li>
                  <li>Minimal data collection principle</li>
                  <li>No long-term storage of personal information</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Data Retention</h3>
                <p className="text-muted-foreground text-sm">
                  We retain analytics data for up to 26 months to identify trends and improve our service. 
                  Contact form submissions are retained only as long as necessary to respond to your inquiry.
                </p>
              </div>
            </div>
          </Card>

          {/* Your Rights */}
          <Card className="p-6 sm:p-8 shadow-card">
            <h2 className="text-2xl font-bold mb-4">Your Rights</h2>
            <p className="text-muted-foreground mb-4">You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Access information about what data we collect</li>
              <li>Request deletion of your contact information (if provided)</li>
              <li>Opt out of analytics tracking</li>
              <li>Disable cookies through your browser settings</li>
              <li>Contact us with privacy-related questions or concerns</li>
            </ul>
          </Card>

          {/* Children's Privacy */}
          <Card className="p-6 sm:p-8 shadow-card">
            <h2 className="text-2xl font-bold mb-4">Children's Privacy</h2>
            <p className="text-muted-foreground">
              Our service is designed to be family-friendly and does not knowingly collect personal information from children under 13. 
              Since we don't require account creation and process images locally, children can safely use our tool under parental supervision.
            </p>
          </Card>

          {/* Contact & Updates */}
          <Card className="p-6 sm:p-8 shadow-card">
            <h2 className="text-2xl font-bold mb-4">Policy Updates & Contact</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Policy Changes</h3>
                <p className="text-muted-foreground text-sm">
                  We may update this privacy policy occasionally. Changes will be posted on this page with an updated "Last modified" date. 
                  Continued use of our service after changes constitutes acceptance of the updated policy.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Contact Us</h3>
                <p className="text-muted-foreground text-sm mb-2">
                  If you have questions about this privacy policy or our data practices, please contact us:
                </p>
                <div className="text-sm text-muted-foreground">
                  <p>Email: privacy@bravepinkgenerator.net</p>
                  <p>Or use our <Link to="/contact" className="text-primary hover:underline">contact form</Link></p>
                </div>
              </div>
            </div>
          </Card>
        </main>

        {/* Footer */}
        <footer className="text-center mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            This privacy policy is effective as of January 1, 2025, and applies to all users of Brave Pink Generator.
          </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
      </div>
    </div>
  );
};

export default Privacy;