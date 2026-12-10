(() => {
  // Theme switcher (Auto / Dark / Light)
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  let savedTheme = null;
  try { savedTheme = localStorage.getItem("ka_theme"); } catch {}
  if (savedTheme === "dark" || savedTheme === "light") {
    root.dataset.theme = savedTheme;
  }
  const syncThemeLabel = () => {
    if (!themeBtn) return;
    const isDark = root.dataset.theme === "dark" || (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
    themeBtn.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
    themeBtn.querySelector(".theme-label").textContent = isDark ? "Light" : "Dark";
  };
  syncThemeLabel();
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = root.dataset.theme === "dark" || (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
      const next = isDark ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("ka_theme", next); } catch {}
      syncThemeLabel();
    });
  }

  // Ambient sky-sparkles & telemetry constellation canvas
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion) {
    const cv = document.createElement("canvas");
    cv.id = "fxBg";
    cv.setAttribute("aria-hidden", "true");
    document.body.prepend(cv);
    const ctx = cv.getContext("2d");
    let w = 0, h = 0, dpr = 1;
    const pointer = { x: -9999, y: -9999 };
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", e => { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
    window.addEventListener("pointerleave", () => { pointer.x = -9999; pointer.y = -9999; });

    const count = w < 640 ? 16 : 26;
    const motes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34 - 0.08,
      r: 1.6 + Math.random() * 2.2,
      sparkle: i % 3 === 0,
      phase: Math.random() * Math.PI * 2
    }));

    const drawSparkle = (x, y, size, alpha, color) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * size, Math.sin(a) * size);
        ctx.lineTo(Math.cos(a + Math.PI / 4) * (size * 0.28), Math.sin(a + Math.PI / 4) * (size * 0.28));
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = (t) => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, w, h);
        const isDark = root.dataset.theme === "dark" || (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
        const c1 = isDark ? "rgba(56, 189, 248, 0.7)" : "rgba(59, 122, 232, 0.55)";
        const c2 = isDark ? "rgba(34, 211, 238, 0.8)" : "rgba(23, 152, 220, 0.65)";
        const lineCol = isDark ? "56, 189, 248" : "59, 122, 232";

        for (let i = 0; i < motes.length; i++) {
          const m = motes[i];
          const dxp = pointer.x - m.x, dyp = pointer.y - m.y;
          const distP = Math.hypot(dxp, dyp);
          if (distP > 0 && distP < 140) {
            m.x += (dxp / distP) * 0.28;
            m.y += (dyp / distP) * 0.28;
          }
          m.x += m.vx;
          m.y += m.vy;
          if (m.x < -16) m.x = w + 16;
          if (m.x > w + 16) m.x = -16;
          if (m.y < -16) m.y = h + 16;
          if (m.y > h + 16) m.y = -16;

          const twinkle = 0.45 + 0.55 * Math.sin(t * 0.0022 + m.phase);
          if (m.sparkle) {
            drawSparkle(m.x, m.y, m.r * 2.4, twinkle * 0.75, c2);
          } else {
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
            ctx.fillStyle = c1;
            ctx.globalAlpha = twinkle * 0.55;
            ctx.fill();
          }

          for (let j = i + 1; j < motes.length; j++) {
            const n = motes[j];
            const d = Math.hypot(m.x - n.x, m.y - n.y);
            if (d < 125) {
              ctx.beginPath();
              ctx.moveTo(m.x, m.y);
              ctx.lineTo(n.x, n.y);
              ctx.strokeStyle = `rgba(${lineCol}, ${(1 - d / 125) * (isDark ? 0.18 : 0.15)})`;
              ctx.lineWidth = 1;
              ctx.globalAlpha = 1;
              ctx.stroke();
            }
          }
        }
        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // Interactive Network Topology Map
  const NS = "http://www.w3.org/2000/svg", svg = document.getElementById("topo");
  const readout = document.querySelector("#topoReadout .tr-text");
  const nodes = [
    ["About", "about", "01 // PROFILE & INTERESTS"],
    ["Education", "education", "02 // POLINES D4 TELECOM"],
    ["Skills", "skills", "03 // RF, ISO 17025 & PYTHON"],
    ["Experience", "experience", "04 // IDTH KOMDIGI INTERN"],
    ["Organization", "organization", "05 // PDC & KAMADIKSI"],
    ["Gallery", "gallery", "06 // CERTIFICATES & LAB PHOTOS"],
    ["Projects", "projects", "07 // IOT & SMART SYSTEMS"],
    ["Certificates", "certificates", "08 // BNSP & CCNA VERIFIED"],
    ["Contact", "contact", "09 // EMAIL & SOCIAL LINKS"]
  ];
  const c = 210, r = 150, mk = (t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const pts = nodes.map((_, i) => { const t = (i / nodes.length) * 2 * Math.PI - Math.PI / 2; return [c + r * Math.cos(t), c + r * Math.sin(t)]; });
  const lines = [];
  pts.forEach((p, i) => { svg.appendChild(mk("line", { x1: c, y1: c, x2: p[0], y2: p[1] })); lines.push([c, c, p[0], p[1]]); });
  pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; svg.appendChild(mk("line", { class: "ring-edge", x1: p[0], y1: p[1], x2: q[0], y2: q[1], opacity: .45 })); });
  const map = {};
  const firePulse = (tx, ty) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const burst = mk("circle", { class: "pkt", r: 4.4, cx: c, cy: c });
    svg.appendChild(burst);
    const start = performance.now(), dur = 420;
    (function anim(now) {
      const k = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - k, 3);
      burst.setAttribute("cx", c + (tx - c) * ease);
      burst.setAttribute("cy", c + (ty - c) * ease);
      burst.setAttribute("opacity", String(1 - k * 0.4));
      if (k < 1) requestAnimationFrame(anim);
      else burst.remove();
    })(start);
  };
  nodes.forEach(([label, id, desc], i) => {
    const [x, y] = pts[i];
    const g = mk("g", { class: "node", tabindex: 0, role: "link", "aria-label": "Go to " + label });
    g.append(mk("circle", { class: "n-ping", cx: x, cy: y, r: 13 }));
    g.append(mk("circle", { class: "n", cx: x, cy: y, r: 12.5 }));
    const tx = mk("text", { x, y: y + (y > c ? 31 : -21), "text-anchor": "middle" }); tx.textContent = label; g.append(tx);
    const go = () => { firePulse(x, y); document.getElementById(id).scrollIntoView({ behavior: "smooth" }); };
    const showDesc = () => { if (readout) readout.textContent = desc; firePulse(x, y); };
    const resetDesc = () => { if (readout) readout.textContent = "NODE READY // SELECT DESTINATION"; };
    g.addEventListener("click", go);
    g.addEventListener("mouseenter", showDesc);
    g.addEventListener("mouseleave", resetDesc);
    g.addEventListener("focus", showDesc);
    g.addEventListener("blur", resetDesc);
    g.addEventListener("keydown", e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), go()));
    svg.appendChild(g); map[id] = g;
  });
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    lines.forEach((l, i) => {
      const p = mk("circle", { class: "pkt", r: 3.8, cx: l[0], cy: l[1] }); svg.appendChild(p);
      const dur = 2600 + i * 350, t0 = performance.now() + i * 400;
      (function step(t) { const k = (((t - t0) % dur) + dur) % dur / dur; p.setAttribute("cx", l[0] + (l[2] - l[0]) * k); p.setAttribute("cy", l[1] + (l[3] - l[1]) * k); requestAnimationFrame(step); })(t0);
    });
  }

  // scroll spy
  const links = [...document.querySelectorAll("nav a")];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    Object.entries(map).forEach(([k, g]) => g.classList.toggle("on", k === e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section").forEach(s => io.observe(s));

  // menu mobile
  const b = document.querySelector(".burger"), m = document.getElementById("menu");
  b.addEventListener("click", () => b.setAttribute("aria-expanded", m.classList.toggle("open")));
  m.addEventListener("click", () => { m.classList.remove("open"); b.setAttribute("aria-expanded", "false"); });

  // tab skill
  document.querySelectorAll(".tabs button").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".tabs button").forEach(x => x.setAttribute("aria-selected", x === btn));
    document.querySelectorAll(".skills").forEach(u => {
      const show = u.id === btn.dataset.tab;
      u.hidden = !show;
      if (show) {
        u.classList.remove("tab-anim");
        void u.offsetWidth;
        u.classList.add("tab-anim");
        [...u.children].forEach((li, idx) => { li.style.animationDelay = (idx * 55) + "ms"; });
      }
    });
  }));

  // filter proyek
  document.querySelectorAll(".chips button").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".chips button").forEach(x => x.setAttribute("aria-pressed", x === btn));
    document.querySelectorAll("#projects article").forEach(a => a.hidden = btn.dataset.f !== "all" && a.dataset.c !== btn.dataset.f);
  }));

  // salin email
  const cp = document.getElementById("copy"), toast = document.getElementById("toast");
  const cpLabel = cp.textContent.trim();
  let cpTimer;
  cp.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(cp.dataset.email);
      toast.textContent = "Email copied: " + cp.dataset.email;
      cp.textContent = "Copied ✓";
      clearTimeout(cpTimer);
      cpTimer = setTimeout(() => { cp.textContent = cpLabel; }, 1800);
    }
    catch { toast.textContent = "Copy manually: " + cp.dataset.email; }
  });

  // slider foto + slide counter badge
  document.querySelectorAll("[data-slider]").forEach(sl => {
    const track = sl.querySelector(".slides"), n = track.children.length, dots = sl.querySelector(".dots");
    const idx = () => track.clientWidth ? Math.round(track.scrollLeft / track.clientWidth) : 0;
    const go = i => track.scrollTo({ left: ((i + n) % n) * track.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    if (n < 2) { sl.querySelector(".sl-nav").hidden = true; return; }
    const badge = document.createElement("span");
    badge.className = "sl-count";
    sl.appendChild(badge);
    for (let i = 0; i < n; i++) {
      const d = document.createElement("button");
      d.type = "button"; d.setAttribute("aria-label", "Photo " + (i + 1)); d.addEventListener("click", () => go(i)); dots.appendChild(d);
    }
    const mark = () => {
      const curIdx = idx();
      [...dots.children].forEach((d, i) => d.setAttribute("aria-current", i === curIdx));
      badge.textContent = String(curIdx + 1).padStart(2, "0") + " / " + String(n).padStart(2, "0");
    };
    track.addEventListener("scroll", mark, { passive: true }); mark();
    sl.querySelector(".prev").addEventListener("click", () => go(idx() - 1));
    sl.querySelector(".next").addEventListener("click", () => go(idx() + 1));
  });

  // lightbox
  const lb = document.getElementById("lb");
  let list = [], cur = 0;
  const caption = b => b.dataset.cap || b.closest("figure")?.querySelector("figcaption")?.textContent || b.querySelector("img").alt;
  let groupShape = "portrait";
  const show = i => {
    cur = (i + list.length) % list.length;
    const im = list[cur].querySelector("img"), box = lb.querySelector("img");
    lb.dataset.shape = list[cur].dataset.shape || groupShape;
    box.src = im.src; box.alt = im.alt;
    lb.querySelector("figcaption").textContent = caption(list[cur]);
  };
  document.querySelectorAll("[data-group]").forEach(g => {
    const btns = [...g.querySelectorAll("button")];
    btns.forEach((b, i) => b.addEventListener("click", () => {
      list = btns; groupShape = g.dataset.shape || "portrait"; show(i); lb.showModal();
    }));
  });
  lb.querySelector(".lb-x").addEventListener("click", () => lb.close());
  lb.querySelector(".prev").addEventListener("click", () => show(cur - 1));
  lb.querySelector(".next").addEventListener("click", () => show(cur + 1));
  lb.addEventListener("click", e => e.target === lb && lb.close());
  lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); });

  // scroll progress & navbar shadow
  const bar = document.getElementById("scrollProgress"), navEl = document.querySelector(".nav");
  const onScroll = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    if (bar && max > 0) bar.style.width = ((h.scrollTop / max) * 100) + "%";
    if (navEl) navEl.classList.toggle("scrolled", h.scrollTop > 16);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // subtle cursor spotlight on cards
  document.querySelectorAll(".facts, article, .slider").forEach(card => {
    card.addEventListener("pointermove", e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
      card.style.setProperty("--my", (e.clientY - rect.top) + "px");
    });
  });

  // scroll reveal animations
  const revTargets = document.querySelectorAll("main section:not(#profile), article, .facts, .skills li, .timeline > li");
  revTargets.forEach((el, idx) => {
    el.classList.add("reveal");
    el.style.transitionDelay = Math.min((idx % 4) * 65, 195) + "ms";
  });
  const revIo = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        revIo.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revTargets.forEach(el => revIo.observe(el));
})();
