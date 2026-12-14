/** Work index with Gallery ⇄ List toggle (jordigarreta pattern), shared-layout animation between views. */
import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Page } from "../App";
import { Lines } from "../components/Reveal";
import { projects } from "../data/projects";
import { photoUrl, projectPhotos } from "../data/images";

export default function Work() {
  const [view, setView] = useState<"gallery" | "list">("gallery");
  const [filter, setFilter] = useState("All");
  const types = ["All", ...new Set(projects.map((p) => p.type))];
  const list = projects.filter((p) => filter === "All" || p.type === filter);
  return (
    <Page title="Work">
      <section className="sec top">
        <Lines as="h1" className="page-title" text="Selected work 2024—2026" />
        <div className="toolbar mono">
          <div role="group" aria-label="Filter">{types.map((t) => <button key={t} className={t === filter ? "on" : ""} onClick={() => setFilter(t)} aria-pressed={t === filter}>[{t === filter ? "×" : " "}] {t.toUpperCase()}</button>)}</div>
          <div role="group" aria-label="View">{(["gallery", "list"] as const).map((v) => <button key={v} className={v === view ? "on" : ""} onClick={() => setView(v)} aria-pressed={v === view}>[{v === view ? "×" : " "}] {v.toUpperCase()}</button>)}</div>
        </div>
        <LayoutGroup>
          <motion.ul layout className={view === "gallery" ? "grid-view" : "list-view"}>
            <AnimatePresence>
              {list.map((p, i) => (
                <motion.li layout key={p.slug} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.45, delay: i * 0.03 }}>
                  <Link to={`/work/${p.slug}`} data-cursor="View">
                    {view === "gallery" && <motion.div layoutId={`img-${p.slug}`} className="thumb" style={{ background: `linear-gradient(135deg, ${p.palette[0]}, ${p.palette[1]})` }}><img className="thumb-img" src={photoUrl(projectPhotos[p.slug], 800, 600)} srcSet={`${photoUrl(projectPhotos[p.slug], 400, 300)} 400w, ${photoUrl(projectPhotos[p.slug], 800, 600)} 800w, ${photoUrl(projectPhotos[p.slug], 1200, 900)} 1200w`} sizes="(max-width: 720px) 100vw, 33vw" alt={projectPhotos[p.slug].alt} loading="lazy" decoding="async" /></motion.div>}
                    <div className="row-meta"><b>{p.title}</b><span className="mono">{p.type}</span><span className="mono hide-sm">{p.stack.join(" · ")}</span><span className="mono">{p.year}</span></div>
                  </Link>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </section>
    </Page>
  );
}
