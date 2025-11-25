
import { useState, useCallback, useEffect } from "react";
import { useDebounce } from "use-debounce";
import { DropzoneUploader } from "@/components/DropzoneUploader";
import { DuotoneCanvas } from "@/components/DuotoneCanvas";
import { ActionsBar } from "@/components/ActionsBar";
import { ReverseToggle } from "@/components/ReverseToggle";
import { ColorToggle } from "@/components/ColorToggle";
import { Card } from "@/components/ui/card";

interface ProcessedImage {
  url: string;
  filename: string;
  dimensions: { width: number; height: number };
}

const Index = () => {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [processedImage, setProcessedImage] = useState<ProcessedImage | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isReversed, setIsReversed] = useState(false);
  const [useClassicColors, setUseClassicColors] = useState(false);
  
  // Debounce the controls to prevent excessive processing
  const [debouncedIsReversed] = useDebounce(isReversed, 200);
  const [debouncedUseClassicColors] = useDebounce(useClassicColors, 200);

  const handleFileSelect = useCallback((file: File) => {
    setError(null);
    // Revoke previous processed image URL before setting new file
    setProcessedImage(prev => {
      if (prev?.url) {
        URL.revokeObjectURL(prev.url);
      }
      return null;
    });
    setOriginalFile(file);
    setIsProcessing(true);
  }, []);

  const handleReverseToggle = useCallback((checked: boolean) => {
    setIsReversed(checked);
  }, []);

  const handleColorToggle = useCallback((useClassic: boolean) => {
    setUseClassicColors(useClassic);
  }, []);

  const handleProcessingComplete = useCallback((url: string, dimensions: { width: number; height: number }) => {
    setProcessedImage(prev => {
      // Revoke previous URL before setting new one
      if (prev?.url) {
        URL.revokeObjectURL(prev.url);
      }
      
      return originalFile ? {
        url,
        filename: originalFile.name,
        dimensions
      } : null;
    });
    setIsProcessing(false);
  }, [originalFile]);

  const handleProcessingError = useCallback((errorMessage: string) => {
    setError(errorMessage);
    setIsProcessing(false);
  }, []);

  const handleReset = useCallback(() => {
    setProcessedImage(prev => {
      if (prev?.url) {
        URL.revokeObjectURL(prev.url);
      }
      return null;
    });
    setOriginalFile(null);
    setError(null);
    setIsProcessing(false);
    setIsReversed(false);
    setUseClassicColors(false);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      setProcessedImage(prev => {
        if (prev?.url) {
          URL.revokeObjectURL(prev.url);
        }
        return null;
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-surface pb-safe">
      <div className="container mx-auto px-4 py-4 sm:py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-6 sm:mb-12">
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold bg-gradient-duotone bg-clip-text text-transparent mb-2 sm:mb-4">
            Brave Pink Generator - Free Duotone Photo Editor
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2 mb-4">
            Transform your photos with stunning pink and green duotone effects. Professional-quality photo editing that respects your privacy.
          </p>
          <div className="max-w-3xl mx-auto px-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>100% Private & Secure</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                <span>No Upload Required</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Instant Processing</span>
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mt-2 px-2">
            All processing happens locally in your browser using advanced web technologies. Your photos never leave your device, ensuring complete privacy and security.
          </p>
          <p className="text-sm text-muted-foreground mt-1 px-2">
            Features accessibility-friendly color options and mobile-optimized interface for editing on any device.
          </p>
        </header>

        {/* Main content */}
        <main className="space-y-4 sm:space-y-8 pb-20 sm:pb-8">
          {!originalFile && !processedImage && (
            <>
              <Card className="p-4 sm:p-8 shadow-card mx-2 sm:mx-0">
                <DropzoneUploader onFileSelect={handleFileSelect} />
              </Card>

              {/* Features Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mx-2 sm:mx-0">
                <Card className="p-4 shadow-card">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center">
                      <div className="w-4 h-4 bg-pink-500 rounded-full"></div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm mb-2">Privacy First</h3>
                      <p className="text-xs text-muted-foreground">
                        Your photos are processed entirely in your browser. No server uploads, no data collection, complete privacy.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 shadow-card">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                      <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm mb-2">Instant Results</h3>
                      <p className="text-xs text-muted-foreground">
                        Real-time processing with optimized algorithms. See your duotone effects instantly as you adjust settings.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 shadow-card md:col-span-2 lg:col-span-1">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm mb-2">Professional Quality</h3>
                      <p className="text-xs text-muted-foreground">
                        High-quality duotone effects with customizable pink and green color palettes for artistic photography.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* How it Works */}
              <Card className="p-6 sm:p-8 shadow-card mx-2 sm:mx-0">
                <h2 className="text-xl font-bold mb-4 text-center">How It Works</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">
                      1
                    </div>
                    <h3 className="font-semibold mb-2">Upload Your Photo</h3>
                    <p className="text-sm text-muted-foreground">
                      Click or drag to select any image from your device. Supports JPEG, PNG, and WebP formats.
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">
                      2
                    </div>
                    <h3 className="font-semibold mb-2">Customize Effects</h3>
                    <p className="text-sm text-muted-foreground">
                      Adjust colors and reverse effects in real-time. Choose between classic and color-blind friendly modes.
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-3">
                      3
                    </div>
                    <h3 className="font-semibold mb-2">Download Result</h3>
                    <p className="text-sm text-muted-foreground">
                      Export your duotone masterpiece in high quality. No watermarks, completely free to use.
                    </p>
                  </div>
                </div>
              </Card>
            </>
          )}

          {error && (
            <Card className="p-4 sm:p-6 border-destructive bg-destructive/5 mx-2 sm:mx-0">
              <div className="text-center">
                <p className="text-destructive font-medium mb-4">{error}</p>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors min-h-[44px]"
                >
                  Try Again
                </button>
              </div>
            </Card>
          )}

          {originalFile && (
            <>
              <Card className="p-4 sm:p-6 shadow-card mx-2 sm:mx-0">
                <DuotoneCanvas
                  file={originalFile}
                  onProcessingComplete={handleProcessingComplete}
                  onProcessingError={handleProcessingError}
                  isProcessing={isProcessing}
                  isReversed={debouncedIsReversed}
                  useClassicColors={debouncedUseClassicColors}
                />
              </Card>
              
              {/* Controls - Mobile optimized */}
              <Card className="p-4 sm:p-6 shadow-card mx-2 sm:mx-0">
                <div className="space-y-4">
                  <ColorToggle
                    useClassicColors={useClassicColors}
                    onToggle={handleColorToggle}
                    disabled={isProcessing}
                  />
                  <ReverseToggle
                    checked={isReversed}
                    onCheckedChange={handleReverseToggle}
                    disabled={isProcessing}
                  />
                </div>
              </Card>
            </>
          )}
        </main>

        {/* Footer */}
        <footer className="text-center mt-8 sm:mt-16 pt-8 border-t border-border px-2">
          <div className="mb-6">
            <nav className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-4">
              <a href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                About
              </a>
              <a href="/blog" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Blog
              </a>
              <a href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Contact
              </a>
              <a href="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </a>
            </nav>
          </div>
          <p className="text-sm text-muted-foreground">
            All processing happens locally in your browser. Your photos never leave your device.
          </p>
          <p className="text-xs text-muted-foreground/70 mt-2">
            developed by <a 
              href="https://instagram.com/marjono__" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors underline"
            >
              marjono
            </a>
          </p>
        <p className="text-xs text-muted-foreground mt-2">
          <a
            href="https://crystalupscaler.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline hover:text-primary/80"
          >
            CrystalUpscaler
          </a>
        </p>
        <p>
          <a href="https://flux2dev.org/" target="_blank" rel="noopener noreferrer">Flux 2 Dev</a>
        </p>
        </footer>
        
        {/* Mobile spacer to prevent sticky download from covering footer */}
        <div className="h-20 sm:hidden" aria-hidden="true" />
      </div>

      {/* Sticky bottom bar for mobile */}
      {processedImage && (
        <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t border-border pb-safe sm:hidden">
          <div className="p-4 pb-6">
            <ActionsBar
              processedImage={processedImage}
              onReset={handleReset}
              isMobile={true}
            />
          </div>
        </div>
      )}

      {/* Desktop actions */}
      {processedImage && (
        <div className="hidden sm:block">
          <ActionsBar
            processedImage={processedImage}
            onReset={handleReset}
            isMobile={false}
          />
        </div>
      )}
    </div>
  );
};

export default Index;
