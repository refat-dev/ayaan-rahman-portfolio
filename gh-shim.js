/**
 * GitHub Pages runtime shim (loaded first on every page of the static build).
 * -------------------------------------------------------------------------
 * GitHub Pages serves a project site under /<repo>/ and cannot run a server.
 * This tiny script:
 *  1. Prefixes root-relative links created at runtime with the base path.
 *  2. Rewrites root-relative fetch() URLs (e.g. /search-index.json).
 *  3. Emulates the site's /api/* endpoints in the browser (localStorage),
 *     so every form, checkout, booking and login keeps working in the demo.
 * In a normal Node deployment this file is not used — the real API runs.
 */
(function () {
  var s = document.currentScript, BASE = (s && s.getAttribute("data-base")) || "";
  window.__GH_BASE__ = BASE;
  var fix = function (u) {
    return typeof u === "string" && u.charAt(0) === "/" && u.charAt(1) !== "/" && u !== BASE && u.indexOf(BASE + "/") !== 0 ? BASE + u : u;
  };
  // 1. Fix root-relative links rendered by JavaScript (observer) and, as a
  //    fallback, right before a link is followed (capture-phase events).
  var fixLink = function (a) {
    var h = a.getAttribute("href"), f = fix(h);
    if (f !== h) a.setAttribute("href", f);
  };
  ["click", "auxclick", "contextmenu", "mouseover", "focusin", "touchstart"].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      var a = e.target && e.target.closest && e.target.closest("a[href]");
      if (a) fixLink(a);
    }, { capture: true, passive: true });
  });
  var scan = function (root) {
    if (root.nodeType !== 1) return;
    if (root.matches("a[href]")) fixLink(root);
    root.querySelectorAll("a[href]").forEach(fixLink);
  };
  new MutationObserver(function (list) {
    list.forEach(function (m) {
      if (m.type === "attributes") scan(m.target);
      else m.addedNodes.forEach(scan);
    });
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["href"] });

  // 2 + 3. fetch() wrapper
  var KEY = "ghdemo:" + BASE + ":";
  var get = function (k, d) { try { return JSON.parse(localStorage.getItem(KEY + k)) || d; } catch (e) { return d; } };
  var put = function (k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) {} };
  var res = function (body, status) { return new Response(JSON.stringify(body), { status: status || 200, headers: { "Content-Type": "application/json" } }); };
  var err = function (msg, status) { return res({ error: msg, statusMessage: msg }, status || 422); };
  var isEmail = function (v) { return typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); };
  var id = function (p) { return p + "-" + Math.random().toString(36).slice(2, 8).toUpperCase(); };
  var NOTE = " (Demo mode: saved in your browser.)";

  function parse(body) {
    if (!body) return {};
    if (typeof body === "string") { try { return JSON.parse(body); } catch (e) { return Object.fromEntries(new URLSearchParams(body)); } }
    if (body instanceof FormData || body instanceof URLSearchParams) return Object.fromEntries(body);
    return body;
  }

  function handle(path, method, b, q) {
    var users = get("users", []), me = get("me", null);
    if (path === "/api/auth/me") return res({ user: me });
    if (path === "/api/auth/logout") { put("me", null); return res({ ok: true }); }
    if (path === "/api/auth/register") {
      if (!b.name || !isEmail(b.email) || !b.password || b.password.length < 8) return err("Name, valid email and a password of at least 8 characters are required.");
      if (users.some(function (u) { return u.email === b.email.toLowerCase(); })) return err("An account with this email already exists.", 409);
      var u = { id: id("USR"), name: b.name.trim(), email: b.email.trim().toLowerCase(), pw: b.password };
      users.push(u); put("users", users); put("me", { id: u.id, name: u.name, email: u.email });
      return res({ user: get("me") }, 201);
    }
    if (path === "/api/auth/login") {
      var f = users.filter(function (u) { return u.email === String(b.email || "").trim().toLowerCase() && u.pw === b.password; })[0];
      if (!f) return err("Email or password is incorrect.", 401);
      put("me", { id: f.id, name: f.name, email: f.email }); return res({ user: get("me") });
    }
    if (path === "/api/orders" && method === "GET") {
      var orders = get("orders", []);
      if (q.get("id")) {
        var o = orders.filter(function (o) { return o.id === q.get("id").toUpperCase() && o.email === String(q.get("email") || "").toLowerCase(); })[0];
        return o ? res({ order: o }) : err("We couldn't find an order with those details.", 404);
      }
      if (!me) return err("Please sign in.", 401);
      return res({ orders: orders.filter(function (o) { return o.userId === me.id; }).reverse() });
    }
    if (path === "/api/orders") {
      var c = b.customer || {};
      if (!c.name || !isEmail(c.email)) return err("Please check your name and email.");
      if (!b.items || !b.items.length) return err("Your bag is empty.");
      var lines = b.items.map(function (i) { return { name: i.name || i.id || i.productId, price: +i.price || 0, qty: +i.qty || 1, size: i.size || "" }; });
      var sub = lines.reduce(function (n, l) { return n + l.price * l.qty; }, 0), ship = +b.shippingCost || 0;
      var order = { id: id("ORD"), createdAt: new Date().toISOString(), status: "Processing", email: c.email.trim().toLowerCase(), customer: c, items: lines, lines: lines,
        shipping: b.shipping || "standard", subtotal: sub, shippingCost: ship, total: +(sub + ship).toFixed(2), userId: me ? me.id : null };
      var all = get("orders", []); all.push(order); put("orders", all);
      return res({ order: { id: order.id, total: order.total } }, 201);
    }
    // Generic form endpoints (contact, newsletter, booking, quote, inquiry, lead, audit, subscribe…)
    if (b.website || b.company_website) return res({ message: "Thanks!" });
    if ("email" in b && !isEmail(b.email)) return err("Please enter a valid email address.");
    var bucket = path.replace("/api/", "").replace(/\W+/g, "_");
    var list = get(bucket, []); var ref = id("REF"); list.push(Object.assign({ ref: ref, at: new Date().toISOString() }, b)); put(bucket, list);
    var first = String(b.name || "").split(" ")[0];
    var msgs = {
      newsletter: "You're subscribed — thank you!", subscribe: "You're subscribed — thank you!",
      booking: "Booking " + ref + " received" + (b.price ? " — estimated $" + b.price : "") + ". We'll confirm shortly.",
      quote: "Thanks! Your quote request has been received.", audit: "Audit request received — your report arrives within 48 hours.",
    };
    return res({ message: (msgs[bucket] || "Thank you" + (first ? ", " + first : "") + "! Your message has been received.") + NOTE, ref: ref, id: ref, price: b.price, host: b.url }, 201);
  }

  var orig = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var url = typeof input === "string" ? input : input && input.url ? input.url : String(input);
    var U; try { U = new URL(url, location.href); } catch (e) { return orig(input, init); }
    if (U.origin === location.origin) {
      var p = U.pathname.indexOf(BASE + "/api/") === 0 ? U.pathname.slice(BASE.length) : U.pathname;
      if (p.indexOf("/api/") === 0) {
        var method = ((init && init.method) || (input && input.method) || "GET").toUpperCase();
        return new Promise(function (r) { setTimeout(function () { r(handle(p.replace(/\/$/, ""), method, parse(init && init.body), U.searchParams)); }, 350); });
      }
      if (typeof input === "string") input = fix(input);
    }
    return orig(input, init);
  };
})();
