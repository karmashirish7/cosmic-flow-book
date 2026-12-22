import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect, useRef } from "react";
import AstroKarmaz from "./pages/AstroKarmaz";
import AiPredictor from "./pages/AiPredictor";
import Kundli from "./pages/Kundli";
import CourseHome from "./pages/course/CourseHome";
import Concepts from "./pages/course/Concepts";
import Chapter from "./pages/course/Chapter";
import ComingSoon from "./pages/course/ComingSoon";
import Books from "./pages/course/Books";

// The 3D sky (three.js) loads only when someone opens Explore.
const Explore = lazy(() => import("./pages/Explore"));
import NotFound from "./pages/NotFound";
import { LanguageProvider } from "./i18n/language";

const queryClient = new QueryClient();

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

// The Meta Pixel in index.html tracks the first page load. This app swaps pages
// without reloading, so send a PageView on every later route change too.
function MetaPixelPageView() {
  const { pathname } = useLocation();
  const isFirst = useRef(true);
  useEffect(() => {
    if (isFirst.current) { isFirst.current = false; return; }
    (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq?.("track", "PageView");
  }, [pathname]);
  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <MetaPixelPageView />
        <Routes>
          <Route path="/" element={<AstroKarmaz />} />
          {/* Legacy link — the Astrokarmaz site now lives at the root. */}
          <Route path="/astrokarmaz" element={<Navigate to="/" replace />} />
          <Route path="/ai-predictor" element={<AiPredictor />} />
          <Route path="/kundli" element={<Kundli />} />
          {/* The books list now lives in the course (the worker redirects /books too). */}
          <Route path="/books" element={<Navigate to="/course/books" replace />} />
          <Route path="/course" element={<CourseHome />} />
          <Route path="/course/concepts" element={<Concepts />} />
          <Route path="/course/concepts/:chapter" element={<Chapter />} />
          <Route path="/course/video" element={<ComingSoon id="video" />} />
          <Route path="/course/test" element={<ComingSoon id="test" />} />
          <Route path="/course/appendix" element={<ComingSoon id="appendix" />} />
          <Route path="/course/books" element={<Books />} />
          <Route
            path="/explore"
            element={
              <Suspense fallback={<div className="min-h-screen bg-background" />}>
                <Explore />
              </Suspense>
            }
          />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
