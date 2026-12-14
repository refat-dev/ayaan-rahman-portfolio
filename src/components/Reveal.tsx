/** Scroll-triggered reveals with Framer Motion: <Lines> masks each line; <Fade> rises in. */
import { motion } from "framer-motion";
const ease = [0.2, 0.8, 0.2, 1] as const;

export function Lines({ text, as: Tag = "h2", className = "" }: { text: string; as?: "h1" | "h2" | "p"; className?: string }) {
  const MotionTag = motion[Tag];
  return (
    <MotionTag className={className} aria-label={text} initial="hide" whileInView="show" viewport={{ once: true, margin: "-10% 0px" }}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="mask" aria-hidden><motion.span style={{ display: "inline-block" }} variants={{ hide: { y: "110%" }, show: { y: 0, transition: { duration: 0.9, ease, delay: i * 0.04 } } }}>{w}&nbsp;</motion.span></span>
      ))}
    </MotionTag>
  );
}
export function Fade({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-8% 0px" }} transition={{ duration: 0.9, ease, delay }}>{children}</motion.div>;
}
