/** Contact form → POST /api/contact with client validation, loading / success / error states. */
import { useState } from "react";
import { motion } from "framer-motion";
import { Page } from "../App";
import { Lines } from "../components/Reveal";

export default function Contact() {
  const [state, setState] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setState("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const j = await res.json(); if (!res.ok) throw new Error(j.error);
      setState("ok"); setMsg(j.message); form.reset();
    } catch (err) { setState("err"); setMsg((err as Error).message || "Network error"); }
  }
  return (
    <Page title="Contact">
      <section className="sec top contact">
        <div>
          <Lines as="h1" className="page-title" text="Let's make something unforgettable." />
          <p className="mono">HELLO@AYAAN.DEV<br />DHAKA — WORKING WORLDWIDE</p>
        </div>
        {state === "ok" ? (
          <motion.div className="sent" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} role="status"><h2>Message sent ✦</h2><p>{msg}</p><button className="btn-big" onClick={() => setState("idle")}>Send another</button></motion.div>
        ) : (
          <form className="form" onSubmit={submit} noValidate>
            <label>Your name<input name="name" required minLength={2} autoComplete="name" /></label>
            <label>Email<input name="email" type="email" required autoComplete="email" /></label>
            <fieldset><legend>Budget</legend><div className="chips">{["< $10k", "$10–25k", "$25–60k", "$60k+"].map((b, i) => <label key={b}><input type="radio" name="budget" value={b} defaultChecked={i === 1} /><span>{b}</span></label>)}</div></fieldset>
            <label>Tell me about your project<textarea name="message" rows={5} required minLength={20} /></label>
            <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden />
            <button className="btn-big" disabled={state === "loading"} data-cursor="Send">{state === "loading" ? "Sending…" : "Send message →"}</button>
            <p className={`msg ${state}`} role="alert">{state === "err" ? msg : ""}</p>
          </form>
        )}
      </section>
    </Page>
  );
}
