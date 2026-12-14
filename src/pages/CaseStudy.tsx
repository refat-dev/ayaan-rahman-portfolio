/** Case study page with parallax hero art, sticky meta column and next-project link. */
import { useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Page } from "../App";
import { Fade, Lines } from "../components/Reveal";
import { bySlug, projects } from "../data/projects";
import NotFound from "./NotFound";

export default function CaseStudy() {
  const { slug = "" } = useParams();
  const p = bySlug(slug);
  const hero = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  if (!p) return <NotFound />;
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <Page title={p.title}>
      <section className="sec top">
        <p className="mono">[ {p.type.toUpperCase()} — {p.year} ]</p>
        <Lines as="h1" className="page-title" text={p.title} />
        <Lines as="p" className="lead" text={p.summary} />
      </section>
      <div ref={hero} className="case-hero">
        <motion.div style={{ y, scale, background: `linear-gradient(135deg, ${p.palette[0]}, ${p.palette[1]})` }} className="case-art">
          {[0, 1, 2, 3].map((k) => <span key={k} style={{ background: p.palette[2], left: `${15 + k * 20}%`, top: `${20 + (k % 2) * 35}%`, width: `${18 - k * 2}vw` }} />)}
        </motion.div>
      </div>
      <section className="sec case-body">
        <aside className="mono case-meta">
          <p>CLIENT<br /><b>{p.client}</b></p><p>YEAR<br /><b>{p.year}</b></p><p>STACK<br /><b>{p.stack.join(", ")}</b></p>
        </aside>
        <div>
          <Fade><h2>The challenge</h2><p>{p.challenge}</p></Fade>
          <Fade><h2>The solution</h2><p>{p.solution}</p></Fade>
          <Fade><h2>Results</h2><ul className="results">{p.results.map((r) => <li key={r}>{r}</li>)}</ul></Fade>
        </div>
      </section>
      <Link to={`/work/${next.slug}`} className="next" data-cursor="Next" style={{ background: `linear-gradient(135deg, ${next.palette[0]}, ${next.palette[1]})` }}>
        <span className="mono">NEXT PROJECT</span><b>{next.title}</b>
      </Link>
    </Page>
  );
}
