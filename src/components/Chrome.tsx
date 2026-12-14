/** Editorial corner overlay in mono type (jordigarreta pattern) + live local clock + nav. */
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

export default function Chrome() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dhaka" }));
    tick(); const t = setInterval(tick, 15000); return () => clearInterval(t);
  }, []);
  const links: [string, string][] = [["/", "Index"], ["/work", "Work"], ["/about", "About"], ["/contact", "Contact"]];
  return (
    <header className="chrome">
      <NavLink to="/" className="c-tl mono" aria-label="Ayaan Rahman home">AYAAN RAHMAN</NavLink>
      <p className="c-tc mono hide-sm">CREATIVE DEVELOPER<br /><span className="dot" /> AVAILABLE — Q1 2027</p>
      <p className="c-tr mono">DHAKA, {time}<br /><span className="hide-sm">BUILDING SOMETHING NEW</span></p>
      <nav className="c-bl mono" aria-label="Main">
        {links.map(([to, l]) => <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? "on" : "")}><span>[{" "}]</span> {l.toUpperCase()}</NavLink>)}
      </nav>
      <p className="c-br mono"><a href="mailto:hello@ayaan.dev">[EMAIL]</a><br /><a href="https://github.com" target="_blank" rel="noreferrer">[GITHUB]</a></p>
    </header>
  );
}
