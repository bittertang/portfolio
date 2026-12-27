import { lazy, Suspense, useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import posthog from "posthog-js";
import Home from "./pages/Home";
import HomePage from "./pages/HomePage";
import CaseStudy from "./pages/CaseStudy";
import ZoomCaseStudy from "./pages/ZoomCaseStudy";
import About from "./pages/About";
import Playground from "./pages/Playground";

// Design system preview: not linked from the site, and loaded on demand so it
// adds nothing to the main bundle.
const Preview = lazy(() => import("./pages/Preview"));

// Playground and About share one page shell, so moving between them keeps the
// scroll position. Everything else (the home page, opening or leaving a case
// study) starts at the top.
const TAB_PATHS = ["/playground", "/about"];

function PageViewTracker() {
  const location = useLocation();

  useEffect(() => {
    posthog.capture("$pageview");
  }, [location]);

  return null;
}

function ScrollToTop() {
  const { pathname, state } = useLocation();
  const previous = useRef(pathname);

  useEffect(() => {
    const switchedTabs = TAB_PATHS.includes(previous.current) && TAB_PATHS.includes(pathname);
    previous.current = pathname;
    if (!switchedTabs && !state?.fromPreview && !state?.preview) window.scrollTo(0, 0);
    // Only a path change should trigger this; `state` is read, not watched.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <div className="min-h-screen">
      <ScrollToTop />
      <PageViewTracker />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route element={<Home />}>
          <Route path="/playground" element={<Playground />} />
          <Route path="/about" element={<About />} />
        </Route>
        {/* Redesigned case studies have their own page; the rest use CaseStudy. */}
        <Route path="/work/project-5" element={<ZoomCaseStudy />} />
        <Route path="/work/:slug" element={<CaseStudy />} />
        <Route
          path="/preview"
          element={
            <Suspense fallback={null}>
              <Preview />
            </Suspense>
          }
        />
      </Routes>
    </div>
  );
}
