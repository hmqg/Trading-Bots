/* ==========================================================
   Trading-Bots Portfolio — Interaktionen
   Daten kommen aus bots.js (window.BOTS, window.SITE_CONFIG)
   ========================================================== */
(() => {
  "use strict";

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const cfg = window.SITE_CONFIG || {};
  const bots = Array.isArray(window.BOTS) ? window.BOTS : [];

  /* ---------- helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const isNum = (v) => typeof v === "number" && isFinite(v);
  const fmt = (v, d = 0) => {
    if (Object.is(v, -0) || Math.abs(v) < Math.pow(10, -d) / 2) v = 0;
    return v.toLocaleString("de-DE", { minimumFractionDigits: d, maximumFractionDigits: d });
  };
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const avg = (a) => (a.length ? a.reduce((s, v) => s + v, 0) / a.length : null);

  const STATUS = {
    live: { label: "Live", cls: "badge-live" },
    backtest: { label: "Backtest", cls: "badge-backtest" },
    dev: { label: "In Entwicklung", cls: "badge-dev" },
  };

  // Count-up number markup. Shows the final value until JS animates it.
  function countEl(value, { decimals = 0, prefix = "", suffix = "" } = {}) {
    if (!isNum(value)) return '<span class="na">—</span>';
    return `<span class="count" data-value="${value}" data-decimals="${decimals}" data-prefix="${esc(prefix)}" data-suffix="${esc(suffix)}">${esc(prefix)}${fmt(value, decimals)}${esc(suffix)}</span>`;
  }

  function sparkline(points, id) {
    const pts = Array.isArray(points) ? points.filter(isNum) : [];
    if (pts.length < 2) return '<div class="spark-empty mono">// noch keine Equity-Daten</div>';
    const W = 100, H = 40, pad = 3;
    const min = Math.min(...pts), max = Math.max(...pts), span = max - min || 1;
    const xy = pts.map((p, i) => [(i / (pts.length - 1)) * W, H - pad - ((p - min) / span) * (H - pad * 2)]);
    const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)},${y.toFixed(2)}`).join("");
    const up = pts[pts.length - 1] >= pts[0];
    return `<svg class="spark${up ? "" : " down"}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="currentColor" stop-opacity=".28"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/>
      </linearGradient></defs>
      <path d="${line}L${W},${H}L0,${H}Z" fill="url(#${id})"/>
      <path class="spark-line" d="${line}"/>
    </svg>`;
  }

  const metric = (label, html, cls = "") =>
    `<div class="metric"><div class="metric-label">${label}</div><div class="metric-value ${cls}">${html}</div></div>`;

  function botCard(b, i) {
    const st = STATUS[b.status] || STATUS.dev;
    const profitCls = isNum(b.profit) ? (b.profit >= 0 ? "pos" : "neg") : "";
    return `<article class="bot-card glass" style="--i:${i}">
      <div class="bot-head">
        <div>
          <h3 class="bot-name">${esc(b.name)}</h3>
          <div class="bot-meta"><span class="chip market">${esc(b.market)}</span><span class="chip">${esc(b.strategy)}</span></div>
        </div>
        <span class="badge ${st.cls}">${st.label}</span>
      </div>
      <p class="bot-desc">${esc(b.description)}</p>
      ${sparkline(b.equity, "spark-grad-" + i)}
      <div class="metrics">
        ${metric("Profit", countEl(b.profit, { decimals: 1, prefix: b.profit > 0 ? "+" : "", suffix: "%" }), profitCls)}
        ${metric("Max DD", countEl(b.maxDrawdown, { decimals: 1, suffix: "%" }), isNum(b.maxDrawdown) ? "neg" : "")}
        ${metric("Win Rate", countEl(b.winRate, { decimals: 1, suffix: "%" }))}
        ${metric("Ø RR", countEl(b.avgRR, { decimals: 2, prefix: "1:" }))}
        ${metric("Trades", countEl(b.trades))}
        ${metric("Zeitraum", esc(b.period || "—"), "small")}
      </div>
      <div class="bot-foot">
        <span>bot_${String(i + 1).padStart(2, "0")}</span>
        ${b.placeholder ? '<span class="demo">Beispieldaten</span>' : `<span>${esc(b.market)}</span>`}
      </div>
    </article>`;
  }

  function stat(label, html, sub, i, cls = "") {
    return `<div class="stat glass" style="--i:${i}">
      <div class="stat-label">${label}</div>
      <div class="stat-value ${cls}">${html}</div>
      <div class="stat-sub">${sub}</div>
    </div>`;
  }

  /* ---------- render ---------- */
  function render() {
    const grid = $("#botsGrid");
    grid.innerHTML = bots.map(botCard).join("");

    const wr = bots.map((b) => b.winRate).filter(isNum);
    const rr = bots.map((b) => b.avgRR).filter(isNum);
    const dd = bots.map((b) => b.maxDrawdown).filter(isNum);
    const live = bots.filter((b) => b.status === "live").length;
    const withData = (n) => `über ${n} ${n === 1 ? "Bot" : "Bots"} mit Daten`;

    $("#overview").innerHTML = [
      stat("Bots", countEl(bots.length), `davon ${live} live`, 0),
      stat("Ø Win Rate", countEl(avg(wr), { decimals: 1, suffix: "%" }), withData(wr.length), 1),
      stat("Ø RR", countEl(avg(rr), { decimals: 2, prefix: "1:" }), withData(rr.length), 2),
      stat("Größter Max DD", countEl(dd.length ? Math.max(...dd) : null, { decimals: 1, suffix: "%" }), "schlechtester Wert", 3, "neg"),
    ].join("");

    $("#placeholderNote").hidden = !bots.some((b) => b.placeholder);

    // contact + footer
    const tg = $("#telegramBtn");
    if (cfg.telegramUrl) tg.href = cfg.telegramUrl;
    if (cfg.telegramHandle) $("#telegramHandle").textContent = cfg.telegramHandle;
    $("#year").textContent = new Date().getFullYear();
  }

  /* ---------- count-up ---------- */
  function animateCount(el) {
    const target = parseFloat(el.dataset.value);
    const d = +el.dataset.decimals || 0;
    const pre = el.dataset.prefix || "";
    const suf = el.dataset.suffix || "";
    const dur = 1400;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + fmt(target * e, d) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function initCounts() {
    const els = $$(".count");
    if (reduce || !("IntersectionObserver" in window)) return; // final values already shown
    els.forEach((el) => {
      el.textContent = (el.dataset.prefix || "") + fmt(0, +el.dataset.decimals || 0) + (el.dataset.suffix || "");
    });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { animateCount(en.target); io.unobserve(en.target); }
      }),
      { threshold: 0.6 }
    );
    els.forEach((el) => io.observe(el));
  }

  /* ---------- scroll reveal ---------- */
  function initReveal() {
    const els = $$(".reveal");
    const cards = $$(".bot-card");
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      cards.forEach((c) => c.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));

    // equity line draws in when a card is on screen (works for the mobile slider too)
    const cio = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); cio.unobserve(en.target); }
      }),
      { threshold: 0.4 }
    );
    cards.forEach((c) => cio.observe(c));
  }

  /* ---------- matrix rain ---------- */
  function initMatrix() {
    const canvas = $("#matrix");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    const glyphs = Array.from("アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789$%#+=<>:/");
    const rand = () => glyphs[(Math.random() * glyphs.length) | 0];

    let w = 0, h = 0, fs = 16, colW = 16, cols = 0, drops = [], last = [], interval = 33;
    let raf = 0, lastT = 0, inView = true;

    function setup() {
      const small = innerWidth < 760;
      const dpr = Math.min(window.devicePixelRatio || 1, small ? 1 : 1.5);
      fs = small ? 17 : 16;
      colW = small ? fs * 1.6 : fs;         // fewer columns on mobile
      interval = 1000 / (small ? 16 : 28);  // lower frame rate on mobile
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${fs}px "JetBrains Mono", monospace`;
      ctx.textBaseline = "top";
      cols = Math.ceil(w / colW);
      drops = Array.from({ length: cols }, () => Math.floor(Math.random() * -(h / fs)));
      last = new Array(cols).fill("");
      ctx.fillStyle = "#040706";
      ctx.fillRect(0, 0, w, h);
    }

    function draw() {
      ctx.fillStyle = "rgba(4, 7, 6, 0.09)";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < cols; i++) {
        const x = i * colW;
        const y = drops[i] * fs;
        if (y >= 0) {
          // repaint previous head in green so only the newest glyph glows white
          if (last[i]) { ctx.fillStyle = "#00ff88"; ctx.fillText(last[i], x, y - fs); }
          const ch = rand();
          ctx.fillStyle = "#d8ffec";
          ctx.fillText(ch, x, y);
          last[i] = ch;
        }
        if (y > h && Math.random() > 0.975) { drops[i] = 0; last[i] = ""; }
        else drops[i]++;
      }
    }

    function loop(t) {
      raf = requestAnimationFrame(loop);
      if (t - lastT < interval) return;
      lastT = t;
      draw();
    }
    const start = () => { if (!raf && inView && !document.hidden) raf = requestAnimationFrame(loop); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    function staticFrame() {
      drops = drops.map(() => Math.floor(Math.random() * (h / fs)));
      for (let k = 0; k < 70; k++) draw();
    }

    setup();
    if (reduce) { staticFrame(); }
    else {
      new IntersectionObserver(([en]) => { inView = en.isIntersecting; inView ? start() : stop(); }).observe(canvas);
      document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
      start();
    }

    let lastW = innerWidth, rt;
    addEventListener("resize", () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        if (innerWidth === lastW && Math.abs(canvas.clientHeight - h) < 150) return; // ignore mobile URL-bar jumps
        lastW = innerWidth;
        setup();
        if (reduce) staticFrame();
      }, 200);
    });
  }

  /* ---------- hero text ---------- */
  function initHeroText() {
    const typed = $("#typed");
    const phrases = (cfg.heroPhrases && cfg.heroPhrases.length ? cfg.heroPhrases : [typed.textContent]).map(String);
    if (reduce) { typed.textContent = phrases[0]; return; }

    // title decode effect
    const h1 = $("#heroTitle");
    const final = h1.dataset.text || h1.textContent;
    const pool = "01アカサタナ#$%<>/=+";
    let frame = 0;
    const decode = () => {
      const done = Math.floor(frame / 2.2);
      h1.textContent = Array.from(final).map((c, i) =>
        c === " " || i < done ? c : pool[(Math.random() * pool.length) | 0]).join("");
      frame++;
      if (done < final.length) setTimeout(decode, 40);
      else h1.textContent = final;
    };
    decode();

    // typewriter
    let pi = 0, ci = 0, del = false;
    typed.textContent = "";
    const tick = () => {
      const p = phrases[pi];
      if (!del) {
        typed.textContent = p.slice(0, ++ci);
        if (ci >= p.length) { del = true; return setTimeout(tick, 1900); }
        return setTimeout(tick, 40 + Math.random() * 55);
      }
      typed.textContent = p.slice(0, --ci);
      if (ci <= 0) { del = false; pi = (pi + 1) % phrases.length; return setTimeout(tick, 380); }
      setTimeout(tick, 22);
    };
    setTimeout(tick, 900);
  }

  /* ---------- 3D tilt + glow position ---------- */
  function initTilt() {
    if (!finePointer) return;
    $$(".bot-card").forEach((card) => {
      card.addEventListener("pointerenter", () => card.classList.add("tilting"));
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
        if (reduce) return;
        card.style.setProperty("--rx", ((0.5 - py) * 8).toFixed(2) + "deg");
        card.style.setProperty("--ry", ((px - 0.5) * 10).toFixed(2) + "deg");
      });
      card.addEventListener("pointerleave", () => {
        card.classList.remove("tilting");
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* ---------- custom cursor (desktop only) ---------- */
  function initCursor() {
    if (!finePointer) return;
    const dot = $(".cursor-dot"), ring = $(".cursor-ring");
    const body = document.body;
    body.classList.add("has-cursor");
    let x = -100, y = -100, rx = x, ry = y, raf = 0;

    const follow = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(follow) : 0;
    };

    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      body.classList.add("cursor-visible");
      if (reduce) { rx = x; ry = y; ring.style.transform = dot.style.transform; }
      else if (!raf) raf = requestAnimationFrame(follow);
    }, { passive: true });

    document.addEventListener("pointerover", (e) => {
      ring.classList.toggle("hover", !!e.target.closest("a, button, .bot-card"));
    });
    document.documentElement.addEventListener("mouseleave", () => body.classList.remove("cursor-visible"));
    addEventListener("pointerdown", () => ring.classList.add("down"));
    addEventListener("pointerup", () => ring.classList.remove("down"));
  }

  /* ---------- nav ---------- */
  function initNav() {
    const nav = $("#nav");
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { nav.classList.toggle("scrolled", scrollY > 20); ticking = false; });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (!("IntersectionObserver" in window)) return;
    const links = $$(".nav-links a");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.dataset.section === en.target.id));
      }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["about", "bots", "contact"].forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- mobile slider dots ---------- */
  function initDots() {
    const grid = $("#botsGrid"), dots = $("#sliderDots");
    const cards = $$(".bot-card", grid);
    if (!cards.length) return;
    dots.innerHTML = cards.map(() => "<span></span>").join("");
    const spans = $$("span", dots);
    const update = () => {
      const center = grid.scrollLeft + grid.clientWidth / 2;
      let best = 0, bestD = Infinity;
      cards.forEach((c, i) => {
        const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
        if (d < bestD) { bestD = d; best = i; }
      });
      spans.forEach((s, i) => s.classList.toggle("active", i === best));
    };
    grid.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    update();
  }

  /* ---------- boot ---------- */
  render();
  initCounts();
  initReveal();
  initMatrix();
  initHeroText();
  initTilt();
  initCursor();
  initNav();
  initDots();
})();
