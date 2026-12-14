/** Home: WebGL gallery stage → intro → selected work list with cursor-follow preview → services → CTA. */
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Page } from "../App";
import Stage from "../components/Stage";
import { Fade, Lines } from "../components/Reveal";
import { projects } from "../data/projects";
import { photoBg, projectPhotos } from "../data/images";

export default function Home() {
  const [preview, setPreview] = useState<number | null>(null);
  const pos = useRef({ x: 0, y: 0 });
  const [, force] = useState(0);
  const intro = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: intro, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["10%", "-35%"]);
  return (
    <Page title="Creative Developer">
      <Stage />
      <section ref={intro} className="sec intro">
        <Lines as="p" className="big" text="I design and build digital experiences where code meets craft — WebGL worlds, interactive installations and websites people remember." />
        <motion.p className="huge-scroll" style={{ x }} aria-hidden>CREATIVE DEVELOPER · WEBGL · MOTION ·</motion.p>
      </section>

      <section className="sec">
        <div className="sec-head"><p className="mono">[ SELECTED WORK ]</p><Link to="/work" className="mono link">ALL PROJECTS →</Link></div>
        <ul className="worklist" onPointerMove={(e) => { pos.current = { x: e.clientX, y: e.clientY }; force((n) => n + 1); }} onPointerLeave={() => setPreview(null)}>
          {projects.slice(0, 5).map((p, i) => (
            <li key={p.slug} onPointerEnter={() => setPreview(i)}>
              <Link to={`/work/${p.slug}`} data-cursor="Open">
                <span className="mono idx">{String(i + 1).padStart(2, "0")}</span><span className="wl-title">{p.title}</span>
                <span className="mono hide-sm">{p.stack.join(" · ")}</span><span className="mono">{p.year}</span>
              </Link>
            </li>
          ))}
        </ul>
        {/* Floating preview that follows the cursor */}
        {preview !== null && (
          <motion.div className="wl-preview" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1, x: pos.current.x + 24, y: pos.current.y - 110 }} transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{ background: photoBg(projectPhotos[projects[preview].slug], 560, projects[preview].palette, 380) }} aria-hidden>
            <span>{projects[preview].title}</span>
          </motion.div>
        )}
      </section>

      <section className="sec services">
        <p className="mono">[ WHAT I DO ]</p>
        <div className="svc-grid">
          {[["Creative development", "WebGL, Three.js, shaders and motion-rich front-ends that stay fast."], ["Interactive installations", "Real-time visuals for events, museums and brand spaces."], ["Design engineering", "Design systems and prototypes that bridge Figma and production."], ["Technical direction", "Architecture, performance budgets and mentoring for studios."]].map(([t, d], i) => (
            <Fade key={t} delay={i * 0.08} className="svc"><span className="mono">0{i + 1}</span><h3>{t}</h3><p>{d}</p></Fade>
          ))}
        </div>
      </section>

      <section className="sec cta">
        <Lines as="h2" text="Have a bold idea? Let's build it." />
        <Link to="/contact" className="btn-big" data-cursor="Say hi">Start a project →</Link>
      </section>
    </Page>
  );
}
