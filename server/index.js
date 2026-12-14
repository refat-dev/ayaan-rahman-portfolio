/**
 * Portfolio server: POST /api/contact (validated, honeypot, rate-limited)
 * and static hosting of the built SPA with history fallback.
 */
import express from "express";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const PORT = Number(process.env.PORT || 4005);
const FILE = path.resolve(process.env.DATA_FILE || "./server/data/messages.json");
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../dist");
app.use(express.json({ limit: "20kb" }));

const recent = new Map();
app.post("/api/contact", async (req, res) => {
  const now = Date.now(), hits = (recent.get(req.ip) || []).filter((t) => now - t < 60000);
  if (hits.length >= 5) return res.status(429).json({ error: "Too many messages — try again in a minute." });
  recent.set(req.ip, [...hits, now]);
  const { name, email, budget, message, website } = req.body || {};
  if (website) return res.json({ message: "Thanks!" });
  const ok = (v, a, b) => typeof v === "string" && v.trim().length >= a && v.trim().length <= b;
  if (!ok(name, 2, 80) || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email || "") || !ok(message, 20, 4000))
    return res.status(422).json({ error: "Please add your name, a valid email and a message of at least 20 characters." });
  let list = [];
  try { list = JSON.parse(await fs.readFile(FILE, "utf8")); } catch {}
  list.push({ name: name.trim(), email: email.trim(), budget: ok(budget, 1, 40) ? budget : "n/a", message: message.trim(), at: new Date().toISOString() });
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(list, null, 2));
  res.status(201).json({ message: `Thanks ${name.trim().split(" ")[0]} — I'll get back to you within 48 hours.` });
});
app.use("/api", (_q, r) => r.status(404).json({ error: "Not found" }));
app.use(express.static(dist, { maxAge: "1y", index: false }));
app.get("*", (_q, res) => res.sendFile(path.join(dist, "index.html")));
app.listen(PORT, () => console.log(`Portfolio on http://localhost:${PORT}`));
