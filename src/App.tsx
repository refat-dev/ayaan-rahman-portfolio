/**
 * App shell: corner UI overlay (name, availability, live clock, nav),
 * custom cursor, Lenis smooth scroll and animated route transitions
 * (Framer Motion AnimatePresence + a sliding curtain).
 */
import { AnimatePresence, motion } from "framer-motion";
import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import Chrome from "./components/Chrome";
import Cursor from "./components/Cursor";
import Home from "./pages/Home";
const Work = lazy(() => import("./pages/Work"));
const CaseStudy = lazy(() => import("./pages/CaseStudy"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

export const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
let lenis: Lenis | null = null;

/** Wraps each page: fades content and sweeps a curtain on enter/exit. */
export function Page({ children, title }: { children: React.ReactNode; title: string }) {
  useEffect(() => { document.title = `${title} — Ayaan Rahman`; lenis?.scrollTo(0, { immediate: true }); window.scrollTo(0, 0); }, [title]);
  return (
    <>
      <motion.div className="curtain" initial={{ scaleY: 1 }} animate={{ scaleY: 0, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }} exit={{ scaleY: 1, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }} style={{ originY: 0 }} />
      <motion.main id="main" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] } }} exit={{ opacity: 0, transition: { duration: 0.3 } }}>
        {children}
      </motion.main>
    </>
  );
}

export default function App() {
  const location = useLocation();
  useEffect(() => {
    if (reduced()) return;
    lenis = new Lenis({ duration: 1.15 });
    let id = 0; const raf = (t: number) => { lenis!.raf(t); id = requestAnimationFrame(raf); }; id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis?.destroy(); };
  }, []);
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Chrome />
      <Cursor />
      <Suspense fallback={<div className="loading" role="status">Loading…</div>}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:slug" element={<CaseStudy />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </>
  );
}
