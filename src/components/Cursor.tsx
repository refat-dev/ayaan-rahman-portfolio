/**
 * Custom cursor: a small dot + a lagging ring. The ring grows and
 * shows a label over elements with [data-cursor="Label"]. Only on
 * fine pointers; hidden for reduced motion.
 */
import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null), ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOn(true);
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, id = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button");
      setLabel(t?.dataset.cursor ?? (t ? " " : ""));
    };
    const loop = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`;
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      id = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", move); loop();
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(id); };
  }, []);
  if (!on) return null;
  return (
    <>
      <div ref={dot} className="cur-dot" aria-hidden />
      <div ref={ring} className={`cur-ring ${label ? "big" : ""}`} aria-hidden><span>{label.trim()}</span></div>
    </>
  );
}
