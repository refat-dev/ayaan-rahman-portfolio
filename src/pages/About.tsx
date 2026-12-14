/** About: bio, experience timeline (line draws on scroll), skills with animated bars, awards. */
import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { Page } from "../App";
import { Fade, Lines } from "../components/Reveal";
import { photoUrl, portrait } from "../data/images";

const jobs = [["2024 — now", "Independent", "Creative developer & technical director for studios in Berlin, London and Dhaka."], ["2021 — 2024", "Lumen Studio", "Lead creative developer. Shipped 30+ WebGL campaigns for global brands."], ["2019 — 2021", "Northwind Labs", "Front-end engineer building design systems and interactive data stories."], ["2017 — 2019", "Freelance", "Websites and motion for startups, NGOs and musicians."]];
const skills: [string, number][] = [["Three.js / WebGL / GLSL", 95], ["React / Next.js / TypeScript", 92], ["GSAP / Framer Motion", 94], ["Node.js / APIs", 80], ["TouchDesigner / installations", 75], ["Figma / design systems", 85]];
const awards = ["Awwwards — Site of the Day ×6", "FWA of the Day ×4", "Webby Honoree 2025", "CSS Design Awards — Best UX"];

export default function About() {
  const tl = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: tl, offset: ["start 80%", "end 60%"] });
  return (
    <Page title="About">
      <section className="sec top about-grid">
        <div>
          <Lines as="h1" className="page-title" text="Hi, I'm Ayaan." />
          <Fade><p className="lead">A creative developer from Dhaka working with studios and brands worldwide. I care about the last 10% — the easing curve, the 16 ms frame budget, the moment a visitor smiles.</p></Fade>
          <Fade><p>Over eight years I've built award-winning websites, real-time installations and design systems. I love teaching too: I run free WebGL workshops for students in Bangladesh every winter.</p></Fade>
        </div>
        <Fade className="portrait"><div><img src={photoUrl(portrait, 720, 960)} srcSet={`${photoUrl(portrait, 480, 640)} 480w, ${photoUrl(portrait, 720, 960)} 720w, ${photoUrl(portrait, 1080, 1440)} 1080w`} sizes="(max-width: 720px) 100vw, 40vw" alt={portrait.alt} loading="lazy" decoding="async" /></div></Fade>
      </section>
      <section className="sec">
        <p className="mono">[ EXPERIENCE ]</p>
        <ol ref={tl} className="timeline">
          <motion.span className="tl-line" style={{ scaleY: scrollYProgress }} aria-hidden />
          {jobs.map(([y, c, d]) => <Fade key={y}><li><span className="mono">{y}</span><h3>{c}</h3><p>{d}</p></li></Fade>)}
        </ol>
      </section>
      <section className="sec two">
        <div><p className="mono">[ SKILLS ]</p>
          <ul className="skills">{skills.map(([s, v]) => <li key={s}><span>{s}</span><div className="bar"><motion.i initial={{ scaleX: 0 }} whileInView={{ scaleX: v / 100 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }} /></div></li>)}</ul></div>
        <div><p className="mono">[ RECOGNITION ]</p><ul className="awards">{awards.map((a) => <Fade key={a}><li>{a}</li></Fade>)}</ul></div>
      </section>
    </Page>
  );
}
