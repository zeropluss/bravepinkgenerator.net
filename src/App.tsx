import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Blog from "./pages/Blog";
import ArticleDuotoneGuide from "./pages/ArticleDuotoneGuide";
import ArticlePrivacyFirst from "./pages/ArticlePrivacyFirst";
import ArticleColorTheory from "./pages/ArticleColorTheory";
import ArticleMobilePhotoTrends from "./pages/ArticleMobilePhotoTrends";
import ArticleSocialMediaEditing from "./pages/ArticleSocialMediaEditing";
import ArticleAccessibleEditing from "./pages/ArticleAccessibleEditing";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/art-of-duotone-photography-guide" element={<ArticleDuotoneGuide />} />
          <Route path="/blog/privacy-first-photo-editing-browser-tools" element={<ArticlePrivacyFirst />} />
          <Route path="/blog/color-theory-pink-green-digital-art" element={<ArticleColorTheory />} />
          <Route path="/blog/mobile-photography-trends-2025" element={<ArticleMobilePhotoTrends />} />
          <Route path="/blog/social-media-photo-editing-trends-2025" element={<ArticleSocialMediaEditing />} />
          <Route path="/blog/accessible-photo-editing-inclusive-design" element={<ArticleAccessibleEditing />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
