/**
 * Hero stage: loads the WebGL gallery lazily when WebGL is available
 * and motion is allowed; otherwise shows an accessible static grid.
 */
import { lazy, Suspense, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { projects, type Project } from "../data/projects";
import { photoBg, projectPhotos } from "../data/images";
const Gallery = lazy(() => import("../three/Gallery"));

const webgl = (() => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } })();

export default function Stage() {
  const nav = useNavigate();
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<Project | null>(null);
  const use3D = webgl && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const p = hover ?? projects[active];
  return (
    <section className="stage" aria-label="Featured projects" data-cursor="Drag">
      {use3D ? (
        <Suspense fallback={<div className="stage-loading mono">LOADING SCENE…</div>}>
          <div className="stage-bg" style={{ background: `radial-gradient(circle at 50% 55%, ${p.palette[1]}55, transparent 60%)` }} />
          <Gallery onOpen={(x) => nav(`/work/${x.slug}`)} onHover={setHover} onActive={setActive} />
        </Suspense>
      ) : (
        <div className="stage-fallback">{projects.map((x) => <Link key={x.slug} to={`/work/${x.slug}`} style={{ background: photoBg(projectPhotos[x.slug], 600, x.palette, 400) }}><b>{x.title}</b><span className="mono">{x.type} — {x.year}</span></Link>)}</div>
      )}
      <div className="stage-meta mono" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={p.slug} className="sm-row" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
            <span>{p.title.toUpperCase()}</span><span>{p.type.toUpperCase()}</span><span>{p.year}</span><span>{String(projects.indexOf(p) + 1).padStart(2, "0")}</span>
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="stage-hint mono">SCROLL / DRAG TO EXPLORE — CLICK TO OPEN</p>
    </section>
  );
}
