/* ============================================================
   Everything that moves, for markup that render.ts already put on the page.

   Each block looks for its own elements and does nothing when they are absent,
   so the same script serves the home page and a project page. start() returns a
   function that removes every listener, timer, observer and frame it set up.

   Reduced motion is a real path, not a stub: no trains, no split-flap, no
   diagram packets, no cursor threads, no magnet, no tilt; reveals show at once.
   ============================================================ */

const STORE = "readout:channel";
const CHANNELS = ["client", "recruiter", "engineer"];
const LK = ["red", "blue", "orange", "teal"];
const NS = "http://www.w3.org/2000/svg";

export function start(): () => void {
  const d = document,
    root = d.documentElement;
  const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = d) => r.querySelector<T>(s);
  const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = d) => [...r.querySelectorAll<T>(s)];
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hoverable = matchMedia("(hover: hover)").matches;

  const ac = new AbortController();
  const signal = ac.signal;
  let dead = false;
  const intervals: number[] = [];
  const observers: IntersectionObserver[] = [];
  const cleanups: (() => void)[] = [];
  const on = <E extends Event>(t: EventTarget, type: string, fn: (e: E) => void, opts: AddEventListenerOptions = {}) =>
    t.addEventListener(type, fn as EventListener, { ...opts, signal });
  const every = (fn: () => void, ms: number) => intervals.push(window.setInterval(fn, ms));
  const observe = (fn: IntersectionObserverCallback, opts?: IntersectionObserverInit) => {
    const io = new IntersectionObserver(fn, opts);
    observers.push(io);
    return io;
  };
  const fontsReady = (fn: () => void) => d.fonts?.ready.then(() => !dead && fn());

  // tells the pre-paint script's fail-safe that the page is being driven
  root.classList.add("ready");

  /* ---------- aura rows: the same speed in px/s whatever a row's length ---------- */
  {
    const pace = () =>
      (
        [
          ["#mq", 64],
          ["#mq2", 40],
        ] as const
      ).forEach(([s, v]) => {
        const el = $(s);
        if (el) el.style.setProperty("--dur", `${(el.scrollWidth / 2 / v).toFixed(1)}s`);
      });
    pace();
    fontsReady(pace);
  }

  /* ---------- more-work grid: filter by disclosure tier ---------- */
  const fe = $("#filt");
  if (fe)
    on<MouseEvent>(fe, "click", (e) => {
      const b = (e.target as Element).closest<HTMLButtonElement>("button");
      if (!b) return;
      const apply = () => {
        $$("button", fe).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        $$("#grid .card").forEach((c) => (c.hidden = !(b.dataset.f === "all" || c.dataset.tier === b.dataset.f)));
      };
      if (d.startViewTransition && !RM) {
        root.classList.add("vt-f");
        d.startViewTransition(apply).finished.finally(() => root.classList.remove("vt-f"));
      } else apply();
    });

  /* ---------- timetable: a running role ends at today, not at the build date ---------- */
  {
    const tl = $("#tl");
    if (tl) {
      const A = Number(tl.dataset.a),
        B = Number(tl.dataset.b),
        t = new Date(),
        now = Math.min(B, t.getFullYear() + t.getMonth() / 12);
      $$(".bar.cur", tl).forEach((b) => {
        b.style.width = `${(((now - Number(b.dataset.s)) / (B - A)) * 100).toFixed(2)}%`;
      });
    }
  }

  /* ---------- hero network map ---------- */
  const mapEl = $("#map");
  if (mapEl) {
    const sizePills = () =>
      $$<SVGGElement>(".pl", mapEl).forEach((g) => {
        const t = $<SVGTextElement>("text", g),
          r = $<SVGRectElement>("rect", g);
        if (!t || !r) return;
        const b = t.getBBox();
        r.setAttribute("x", String(b.x - 12));
        r.setAttribute("y", String(b.y - 5));
        r.setAttribute("width", String(b.width + 24));
        r.setAttribute("height", String(b.height + 10));
        r.setAttribute("rx", String((b.height + 10) / 2));
      });
    sizePills();
    fontsReady(sizePills);
    on(matchMedia("(max-width: 899px)"), "change", () => requestAnimationFrame(sizePills));

    /* trains running on each line, stopped dead whenever the hero is off screen */
    const tg = $<SVGGElement>("#trains", mapEl),
      paths = $$<SVGPathElement>(".ln", mapEl);
    if (tg) tg.textContent = "";
    const trains =
      RM || !tg
        ? []
        : paths.map((p, i) => {
            const el = d.createElementNS(NS, "g");
            el.setAttribute("class", "tr");
            el.innerHTML = '<rect x="-13" y="-6" width="26" height="12" rx="6"/>';
            tg.appendChild(el);
            return { el, p, L: p.getTotalLength(), off: i * 170, loop: p.dataset.loop === "1" };
          });
    let run = false,
      rid = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      if (dead) return;
      const t = (now - t0) / 1000;
      trains.forEach((o) => {
        const raw = t * 46 + o.off;
        const s = o.loop ? raw % o.L : o.L - Math.abs((raw % (2 * o.L)) - o.L);
        const a = o.p.getPointAtLength(s),
          b = o.p.getPointAtLength(Math.min(o.L, s + 1)),
          c = o.p.getPointAtLength(Math.max(0, s - 1));
        const ang = (Math.atan2(b.y - c.y, b.x - c.x) * 180) / Math.PI;
        o.el.setAttribute("transform", `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
      });
      if (run) rid = requestAnimationFrame(tick);
    };
    const stop = () => {
      run = false;
      cancelAnimationFrame(rid);
    };
    const ioH = observe(([en]) => {
      const want = en.isIntersecting && !d.hidden && trains.length > 0;
      if (want && !run) {
        run = true;
        rid = requestAnimationFrame(tick);
      } else if (!want) stop();
    });
    ioH.observe(mapEl);
    cleanups.push(stop);
    on(d, "visibilitychange", () => {
      if (d.hidden) stop();
      else if (trains.length) {
        ioH.unobserve(mapEl);
        ioH.observe(mapEl);
      }
    });

    /* station hover card, filled from the station's own data attributes */
    const tip = $("#tip");
    if (tip) {
      on<PointerEvent>(mapEl, "pointerover", (e) => {
        const a = (e.target as Element).closest<SVGAElement>(".st");
        if (!a || e.pointerType !== "mouse") return;
        const b = d.createElement("b"),
          sm = d.createElement("small");
        b.textContent = a.dataset.t ?? "";
        sm.textContent = a.dataset.m ?? "";
        tip.replaceChildren(b, sm, a.getAttribute(`data-l-${root.dataset.ch || "client"}`) ?? "");
        const r = a.getBoundingClientRect(),
          m = mapEl.getBoundingClientRect();
        let x = r.left - m.left + r.width / 2 - 150,
          y = r.top - m.top + r.height + 12;
        x = Math.max(0, Math.min(x, m.width - 300));
        if (y > m.height - 180) y = r.top - m.top - tip.offsetHeight - 12;
        tip.style.left = `${x}px`;
        tip.style.top = `${y}px`;
        tip.classList.add("on");
      });
      on<PointerEvent>(mapEl, "pointerout", (e) => {
        if ((e.target as Element).closest(".st")) tip.classList.remove("on");
      });
    }

    /* gentle parallax between the network and the portrait */
    if (!RM && hoverable) {
      const lays = $$<SVGGElement>(".lay", mapEl);
      on<PointerEvent>(mapEl, "pointermove", (e) => {
        const r = mapEl.getBoundingClientRect(),
          nx = (e.clientX - r.left) / r.width - 0.5,
          ny = (e.clientY - r.top) / r.height - 0.5;
        lays.forEach((g) => {
          const z = Number(g.dataset.z);
          g.style.transform = `translate(${(nx * 10 * z).toFixed(1)}px,${(ny * 8 * z).toFixed(1)}px)`;
        });
      });
      on(mapEl, "pointerleave", () => lays.forEach((g) => (g.style.transform = "")));
    }
  }

  /* ---------- channel switch: a circular wipe from where you clicked ---------- */
  {
    const sw = $(".sw"),
      pill = sw && $(".pill", sw);
    if (sw && pill) {
      const place = () => {
        const b = $<HTMLButtonElement>(`button[data-c="${root.dataset.ch}"]`, sw);
        if (!b) return;
        pill.style.width = `${b.offsetWidth}px`;
        pill.style.transform = `translateX(${b.offsetLeft}px)`;
        $$("button", sw).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      };
      const set = (c: string) => {
        root.dataset.ch = c;
        try {
          localStorage.setItem(STORE, c);
        } catch {
          /* private mode: the choice just will not persist */
        }
        place();
      };
      on<MouseEvent>(sw, "click", (e) => {
        const b = (e.target as Element).closest<HTMLButtonElement>("button");
        const c = b?.dataset.c;
        if (!c || !CHANNELS.includes(c) || c === root.dataset.ch) return;
        if (d.startViewTransition && !RM) {
          root.style.setProperty("--vx", `${e.clientX}px`);
          root.style.setProperty("--vy", `${e.clientY}px`);
          root.classList.add("vt-ch");
          d.startViewTransition(() => set(c)).finished.finally(() => root.classList.remove("vt-ch"));
        } else set(c);
      });
      place();
      fontsReady(place);
      on(window, "resize", place);
    }
  }

  /* ---------- split-flap "next service" ---------- */
  {
    const el = $("#flap");
    const caps: string[] = el ? JSON.parse(el.dataset.caps || "[]") : [];
    if (el && caps.length) {
      const CHR = "ABCDEFGHIJKLMNOPQRSTUVWXYZ&/",
        N = Math.max(...caps.map((c) => c.length));
      el.textContent = "";
      const cells = Array.from({ length: N }, () => {
        const s = d.createElement("span");
        s.setAttribute("aria-hidden", "true");
        el.appendChild(s);
        return s;
      });
      const put = (s: HTMLElement, ch: string) => {
        s.textContent = ch === " " ? "\u00a0" : ch;
        s.classList.toggle("sp", ch === " ");
      };
      const show = (txt: string, anim: boolean) => {
        el.setAttribute("aria-label", txt);
        const pad = txt.padEnd(N, " ");
        cells.forEach((s, i) => {
          const fin = pad[i];
          s.classList.toggle("e", i >= txt.length);
          if (!anim) return put(s, fin);
          if ((s.textContent === "\u00a0" ? " " : s.textContent) === fin) return;
          let n = 2 + (i % 4) + Math.floor(Math.random() * 3);
          const step = () => {
            if (dead) return;
            s.classList.remove("f");
            void s.offsetWidth;
            s.classList.add("f");
            put(s, n-- > 0 ? CHR[Math.floor(Math.random() * CHR.length)] : fin);
            if (n >= 0) setTimeout(step, 55);
          };
          setTimeout(step, i * 22);
        });
      };
      let k = 0;
      show(caps[0], false);
      if (!RM)
        every(() => {
          if (!d.hidden) show(caps[(k = (k + 1) % caps.length)], true);
        }, 3400);
    }
  }

  /* ---------- local clock, and how far it is from the visitor's ---------- */
  {
    const clk = $("#clk"),
      diffEl = $("#diff");
    if (clk) {
      const tz = clk.dataset.tz || "Asia/Karachi";
      const f = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit" });
      const tick = () => (clk.textContent = f.format(new Date()));
      tick();
      every(tick, 20000);
      if (diffEl) {
        // the offset of the clock's zone, read rather than assumed
        const now = new Date(),
          there = new Date(now.toLocaleString("en-US", { timeZone: tz })),
          here = new Date(now.toLocaleString("en-US"));
        const diff = Math.round(((there.getTime() - here.getTime()) / 36e5) * 4) / 4,
          h = Math.abs(diff),
          hs = `${h} ${h === 1 ? "hour" : "hours"}`;
        diffEl.textContent = diff === 0 ? "· same time as you" : diff > 0 ? `· ${hs} ahead of you` : `· ${hs} behind you`;
      }
    }
  }

  /* ---------- copy the email address ---------- */
  $$<HTMLButtonElement>("button[data-copy]").forEach((b) =>
    on(b, "click", async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copy ?? "");
        b.textContent = "Copied";
      } catch {
        b.textContent = "Select it above";
      }
      setTimeout(() => !dead && (b.textContent = "Copy"), 1800);
    }),
  );

  /* ---------- open and flash whatever a station link points at ---------- */
  on<MouseEvent>(d, "click", (e) => {
    const a = (e.target as Element).closest?.('a[href^="#p-"]');
    if (!a) return;
    const t = d.getElementById(a.getAttribute("href")!.slice(1));
    if (!t) return;
    const det = $<HTMLDetailsElement>("details", t);
    if (det) det.open = true;
    if (t.classList.contains("card") && t.hidden) $<HTMLButtonElement>('#filt button[data-f="all"]')?.click();
    t.classList.remove("hit");
    void t.offsetWidth;
    t.classList.add("hit");
  });

  /* ---------- reveals ---------- */
  $$("[data-split]").forEach((h) => {
    const words = (h.textContent ?? "").trim().split(/\s+/);
    h.setAttribute("aria-label", words.join(" "));
    h.replaceChildren(
      ...words.flatMap((w, i) => {
        const o = d.createElement("span"),
          s = d.createElement("span");
        o.className = "w";
        s.style.setProperty("--i", String(i));
        s.textContent = w;
        o.append(s);
        return i ? [" ", o] : [o];
      }),
    );
  });
  const ioR = observe(
    (es) =>
      es.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          ioR.unobserve(en.target);
        }
      }),
    { rootMargin: "0px 0px -8% 0px" },
  );
  $$("[data-split],[data-r],.line,.tl").forEach((el) => ioR.observe(el));
  {
    const hero = $("#hero");
    if (hero) {
      requestAnimationFrame(() => requestAnimationFrame(() => !dead && hero.classList.add("on")));
      setTimeout(() => !dead && hero.classList.add("done"), 3000);
    }
  }

  /* diagram packets: none at all with reduced motion, paused whenever a diagram is off screen */
  if (RM) $$<SVGCircleElement>("svg.flow .pk").forEach((c) => c.remove());
  else {
    const ioD = observe((es) =>
      es.forEach((en) => {
        const s = en.target as SVGSVGElement;
        if (en.isIntersecting) s.unpauseAnimations();
        else s.pauseAnimations();
      }),
    );
    $$<SVGSVGElement>("svg.flow").forEach((s) => ioD.observe(s));
  }

  /* ---------- scroll: progress bar, the work route, the current section ---------- */
  {
    const prog = $(".prog"),
      feat = $("#feat"),
      fill = $(".route .fill"),
      train = $(".route .train"),
      projs = $$(".proj"),
      navA = $$<HTMLAnchorElement>(".links a");
    const secs = $$("main > [data-line], footer");
    let cur: HTMLElement | null = null,
      q = false;
    const upd = () => {
      q = false;
      if (dead) return;
      const h = root.scrollHeight - innerHeight;
      if (prog) prog.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
      if (feat && fill && train) {
        const r = feat.getBoundingClientRect(),
          y = Math.min(Math.max(innerHeight * 0.55 - r.top, 0), r.height);
        fill.style.transform = `scaleY(${(y / r.height).toFixed(4)})`;
        train.style.transform = `translateY(${Math.max(0, y - 44).toFixed(1)}px)`;
        let lc: string | undefined;
        projs.forEach((p) => {
          const passed = p.offsetTop <= y + 8;
          p.classList.toggle("passed", passed);
          if (passed) lc = p.dataset.lc;
        });
        fill.style.setProperty("--lc", lc ? `var(--${lc})` : "var(--ink)");
      }
      if (!secs.length) return;
      let s = secs[0];
      secs.forEach((x) => {
        if (x.getBoundingClientRect().top < innerHeight * 0.4) s = x;
      });
      if (s !== cur) {
        cur = s;
        prog?.style.setProperty("--lc", `var(--${s.dataset.line || "ink"})`);
        navA.forEach((a) =>
          a.toggleAttribute("aria-current", !!s.id && (a.hash === `#${s.id}` || (s.id === "stack" && a.hash === "#about"))),
        );
      }
    };
    on(
      window,
      "scroll",
      () => {
        if (!q) {
          q = true;
          requestAnimationFrame(upd);
        }
      },
      { passive: true },
    );
    on(window, "resize", upd);
    upd();
  }

  /* ---------- certification deck: one tile that spreads its cards into the air ----------
     A mouse opens it by hovering, the keyboard by tabbing into its cards, touch by
     tapping the tile. It opens upward unless the tile is too near the top of the
     screen; on a phone, if the cards still would not fit, the page eases over to them. */
  $$("[data-deck]").forEach((dk) => {
    const face = $(".face", dk),
      first = $(".dc", dk),
      n = $$(".dc", dk).length;
    if (!face || !first) return;
    let t = 0,
      pt = "";
    const place = () => {
      const r = dk.getBoundingClientRect(),
        wide = innerWidth >= 900,
        top = 72,
        bottom = wide ? 0 : 84,
        need = first.offsetHeight + (wide ? 64 : 24 + (n - 1) * 72),
        above = r.top - top,
        below = innerHeight - bottom - r.bottom,
        up = above >= need || above >= below;
      dk.style.setProperty("--th", `${face.offsetHeight}px`);
      dk.dataset.dir = up ? "up" : "dn";
      return up ? need - above : need - below;
    };
    const open = (v: boolean, scroll = false) => {
      clearTimeout(t);
      if (v === dk.classList.contains("open")) return;
      const short = v ? place() : 0;
      dk.classList.toggle("open", v);
      if (scroll && short > 0)
        scrollBy({ top: dk.dataset.dir === "up" ? -short : short, behavior: RM ? "auto" : "smooth" });
    };
    on<PointerEvent>(dk, "pointerenter", (e) => e.pointerType === "mouse" && open(true));
    on<PointerEvent>(dk, "pointerleave", (e) => {
      if (e.pointerType !== "mouse") return;
      clearTimeout(t);
      // a short grace period, so crossing the gap between the tile and a card does not drop them
      t = window.setTimeout(() => open(false), 160);
    });
    on(dk, "focusin", () => open(true));
    on<FocusEvent>(dk, "focusout", (e) => !dk.contains(e.relatedTarget as Node) && open(false));
    on<PointerEvent>(face, "pointerdown", (e) => (pt = e.pointerType));
    on(face, "click", () => pt !== "mouse" && open(!dk.classList.contains("open"), true));
    on<PointerEvent>(d, "pointerdown", (e) => !dk.contains(e.target as Node) && open(false));
    on<KeyboardEvent>(d, "keydown", (e) => e.key === "Escape" && open(false));
    cleanups.push(() => clearTimeout(t));
  });

  /* ---------- open source: what the maintainer said, on hover, tap or Enter ----------
     The button and the card are a native popover pair, so Escape and a tap outside
     already close it. This adds the hover and keeps the card beside its button. */
  {
    let cur: { b: HTMLElement; c: HTMLElement } | null = null,
      t = 0;
    const place = () => {
      if (!cur) return;
      const r = cur.b.getBoundingClientRect(),
        w = cur.c.offsetWidth,
        h = cur.c.offsetHeight,
        vw = root.clientWidth;
      const x = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, vw - w - 12)),
        // above the button and clear of the nav bar, or below it when there is more room there
        above = r.top - 72,
        below = innerHeight - r.bottom - 16,
        y = above >= h || above >= below ? Math.max(12, r.top - h - 4) : Math.min(r.bottom + 4, innerHeight - h - 12);
      cur.c.style.setProperty("--x", `${Math.round(x)}px`);
      cur.c.style.setProperty("--y", `${Math.round(y)}px`);
    };
    const hide = (c: HTMLElement) => {
      clearTimeout(t);
      if (c.matches(":popover-open")) c.hidePopover();
    };
    const show = (b: HTMLElement, c: HTMLElement) => {
      clearTimeout(t);
      if (c.matches(":popover-open")) return;
      c.classList.add("at");
      // naming the button as the source puts the card's link next in the Tab order
      (c.showPopover as (o?: { source: HTMLElement }) => void).call(c, { source: b });
      cur = { b, c };
      place();
      b.classList.add("on");
    };
    $$<HTMLButtonElement>(".qb").forEach((b) => {
      const c = d.getElementById(b.getAttribute("popovertarget") ?? "");
      if (!c || !c.showPopover) return;
      const item = b.closest<HTMLElement>("[data-said]") ?? b;
      const enter = (e: PointerEvent, wait: number) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(t);
        t = window.setTimeout(() => show(b, c), wait);
      };
      const leave = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(t);
        // long enough to move from the item onto the card and use its link
        t = window.setTimeout(() => hide(c), 260);
      };
      on<PointerEvent>(item, "pointerenter", (e) => enter(e, 140));
      on<PointerEvent>(item, "pointerleave", leave);
      on<PointerEvent>(c, "pointerenter", (e) => enter(e, 0));
      on<PointerEvent>(c, "pointerleave", leave);
      on<PointerEvent>(b, "click", (e) => {
        e.preventDefault();
        // a mouse has already opened it by hovering, so its click must not close it again
        if (c.matches(":popover-open") && e.pointerType !== "mouse") hide(c);
        else show(b, c);
      });
      on<ToggleEvent>(c, "toggle", (e) => {
        if (e.newState !== "closed") return;
        b.classList.remove("on");
        if (cur?.c === c) cur = null;
      });
    });
    on(window, "scroll", place, { passive: true });
    on(window, "resize", place);
    cleanups.push(() => clearTimeout(t));
  }

  /* ---------- the transit pass tilts toward the pointer ---------- */
  if (!RM && hoverable) {
    const pw = $(".passw"),
      ps = $("#pass"),
      sh = ps && $(".shine", ps);
    if (pw && ps && sh) {
      on<PointerEvent>(pw, "pointermove", (e) => {
        const r = pw.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width - 0.5,
          y = (e.clientY - r.top) / r.height - 0.5;
        ps.style.transform = `rotateY(${(x * 12).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg)`;
        sh.style.setProperty("--sx", `${(x * 120).toFixed(0)}%`);
        sh.style.setProperty("--so", "1");
      });
      on(pw, "pointerleave", () => {
        ps.style.transform = "";
        sh.style.setProperty("--so", "0");
      });
    }
  }

  /* ---------- cursor: spring threads, magnetic buttons ----------
     Twenty-four hairline threads, six per line colour, hang from the pointer on springs.
     Each is a chain of nodes: the first is pulled to the pointer, every other node to the
     one ahead of it and nudged by its velocity, and the pull weakens down the chain, so a
     fast move whips the threads into loops that orbit and settle back onto the pointer.
     On dark bands they add up like light; the line of the section underneath runs a
     little stronger. Buttons and links lean toward the pointer, and a click bursts into
     eight octilinear sparks. Mouse and trackpad only, apart from the sparks on a tap.
     The canvas draws nothing, and the loop stops, once everything has settled. */
  const cv = $<HTMLCanvasElement>("#trail"),
    cx = cv?.getContext("2d");
  if (!RM && cv && cx) {
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    type Node = { x: number; y: number; vx: number; vy: number };
    type Rgb = [number, number, number];
    // spring per thread varies a little so no two follow alike; tension softens it down the chain
    const TH = 24,
      M = 40,
      DAMP = 0.25,
      TENSION = 0.98,
      STEP = 1000 / 60;
    const lines = Array.from({ length: TH }, (_, i) => ({
      c: i % 4,
      k: 0.45 + (i / TH) * 0.025 + (Math.random() - 0.5) * 0.1,
      f: 0.5 + (Math.random() - 0.5) * 0.01,
      n: Array.from({ length: M }, (): Node => ({ x: 0, y: 0, vx: 0, vy: 0 })),
    }));
    const sparks: { x: number; y: number; a: number; t: number; c: Rgb }[] = [];
    const mag = new Map<HTMLElement, { x: number; y: number; tx: number; ty: number }>();
    let W = 0,
      H = 0,
      mx = 0,
      my = 0,
      seen = false,
      moved = -1e4,
      raf = 0,
      lt = 0,
      acc = 0,
      energy = 0,
      repick = false;
    let host: Element | null = null,
      lead = -1,
      cL: Rgb[] = LK.map((): Rgb => [128, 128, 128]),
      dark = false;
    let tgt: Element | null = null,
      box: { x: number; y: number; w: number; h: number; me: HTMLElement | null } | null = null;
    const size = () => {
      const r = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth;
      H = innerHeight;
      cv.width = W * r;
      cv.height = H * r;
      cx.setTransform(r, 0, 0, r, 0, 0);
    };
    size();
    on(window, "resize", size);

    /* colours resolve inside the section, so dark bands get their brighter line colours */
    const pr = d.createElement("i");
    pr.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    const rgb = (el: Element, k: string): Rgb => {
      pr.style.color = `var(--${k})`;
      el.appendChild(pr);
      const m = getComputedStyle(pr).color.match(/[\d.]+/g);
      pr.remove();
      return m ? [Number(m[0]), Number(m[1]), Number(m[2])] : [128, 128, 128];
    };
    const css = (c: Rgb, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
    const lum = (c: Rgb) => (c[0] * 0.299 + c[1] * 0.587 + c[2] * 0.114) / 255;
    const pick = (el: Element | null) => {
      const h = el?.closest?.("[data-line]") || d.body;
      if (h === host) return;
      host = h;
      lead = LK.indexOf((h as HTMLElement).dataset.line || "");
      cL = LK.map((x) => rgb(h, x));
      dark = lum(rgb(h, "bg")) < 0.4;
    };

    /* magnetic targets: the switch moves as one piece so its sliding pill stays under the label */
    const SEL = "a,button,summary";
    const measure = () => {
      if (!tgt || !tgt.isConnected) {
        tgt = null;
        box = null;
        return;
      }
      const me = (tgt.closest<HTMLElement>(".sw") || tgt) as HTMLElement,
        r = tgt.getBoundingClientRect(),
        o = mag.get(me) || { x: 0, y: 0 };
      box = {
        x: r.left - o.x,
        y: r.top - o.y,
        w: r.width,
        h: r.height,
        me: !(tgt instanceof SVGElement) && r.width <= 620 && r.height <= 110 && !tgt.closest("[data-nomag]") ? me : null,
      };
    };
    const hover = (el: Element | null) => {
      if (el !== tgt) {
        tgt = el;
        measure();
      }
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    if (fine) {
      on<PointerEvent>(
        window,
        "pointermove",
        (e) => {
          if (e.pointerType !== "mouse") return;
          if (!seen) {
            seen = true;
            lines.forEach((l) =>
              l.n.forEach((p) => {
                p.x = e.clientX;
                p.y = e.clientY;
              }),
            );
          }
          mx = e.clientX;
          my = e.clientY;
          moved = performance.now();
          const el = e.target as Element;
          pick(el);
          hover(el.closest?.(SEL) || null);
          kick();
        },
        { passive: true },
      );
      on(root, "mouseleave", () => {
        hover(null);
        kick();
      });
      on(
        window,
        "scroll",
        () => {
          if (seen) {
            repick = true;
            kick();
          }
        },
        { passive: true },
      );
      on(window, "click", () => {
        if (tgt) setTimeout(measure, 0);
      });
    }
    on<PointerEvent>(
      window,
      "pointerdown",
      (e) => {
        if (e.button) return;
        if (e.pointerType !== "mouse") pick(e.target as Element);
        const t = performance.now();
        for (let i = 0; i < 8; i++) sparks.push({ x: e.clientX, y: e.clientY, a: (i * Math.PI) / 4, t, c: cL[i % 4] });
        kick();
      },
      { passive: true },
    );

    /* one fixed 60 Hz step of the springs, so the loops look the same on a 120 Hz screen */
    const step = () => {
      let en = 0;
      for (const l of lines) {
        let k = l.k;
        for (let j = 0; j < M; j++) {
          const p = l.n[j];
          if (!j) {
            p.vx += (mx - p.x) * k;
            p.vy += (my - p.y) * k;
          } else {
            const q = l.n[j - 1];
            p.vx += (q.x - p.x) * k + q.vx * DAMP;
            p.vy += (q.y - p.y) * k + q.vy * DAMP;
          }
          p.vx *= l.f;
          p.vy *= l.f;
          p.x += p.vx;
          p.y += p.vy;
          k *= TENSION;
          en += Math.abs(p.vx) + Math.abs(p.vy);
        }
      }
      return en;
    };
    const draw = (n: Node[]) => {
      let j = 1;
      cx.beginPath();
      cx.moveTo(n[0].x, n[0].y);
      for (; j < M - 2; j++) cx.quadraticCurveTo(n[j].x, n[j].y, (n[j].x + n[j + 1].x) / 2, (n[j].y + n[j + 1].y) / 2);
      cx.quadraticCurveTo(n[j].x, n[j].y, n[j + 1].x, n[j + 1].y);
      cx.stroke();
    };

    const frame = (t: number) => {
      raf = 0;
      if (dead) return;
      const dt = Math.min(64, lt ? t - lt : STEP),
        s = dt / 16.7;
      lt = t;
      if (repick) {
        repick = false;
        const el = d.elementFromPoint(mx, my);
        pick(el);
        hover(el?.closest?.(SEL) || null);
        if (tgt) measure();
      }

      if (fine && seen) {
        acc += dt;
        let n = 0;
        while (acc >= STEP && n < 4) {
          energy = step();
          acc -= STEP;
          n++;
        }
        if (n === 4) acc = 0;
      }

      /* magnet: small controls travel further than wide cards, and settle with a little spring */
      if (box?.me) {
        const me = box.me,
          ccx = box.x + box.w / 2,
          ccy = box.y + box.h / 2;
        if (!mag.has(me)) mag.set(me, { x: 0, y: 0, tx: 0, ty: 0 });
        const m = mag.get(me)!,
          cl = (v: number, l: number) => Math.max(-l, Math.min(l, v)),
          wide = box.w > 320,
          sw = me !== tgt;
        m.tx = cl((mx - ccx) * (wide ? 0.05 : 0.3), sw ? 6 : wide ? 7 : 16);
        m.ty = cl((my - ccy) * (wide ? 0.12 : 0.4), sw ? 4 : wide ? 4 : 10);
      }
      for (const [el, m] of mag) {
        const live = box?.me === el;
        if (!live) {
          m.tx = 0;
          m.ty = 0;
        }
        const z = 1 - Math.pow(live ? 0.74 : 0.8, s);
        m.x += (m.tx - m.x) * z;
        m.y += (m.ty - m.y) * z;
        if (!live && Math.abs(m.x) < 0.08 && Math.abs(m.y) < 0.08) {
          el.style.translate = "";
          mag.delete(el);
        } else el.style.translate = `${m.x.toFixed(2)}px ${m.y.toFixed(2)}px`;
      }

      /* canvas: hairlines that add up like light on dark bands, a coloured scribble on paper */
      cx.clearRect(0, 0, W, H);
      if (fine && energy > 0.5) {
        cx.globalCompositeOperation = dark ? "lighter" : "source-over";
        for (const l of lines) {
          const lit = l.c === lead;
          cx.lineWidth = lit ? 1.3 : 1;
          cx.strokeStyle = css(cL[l.c], (dark ? 0.3 : 0.38) + (lit ? 0.22 : 0));
          draw(l.n);
        }
        cx.globalCompositeOperation = "source-over";
      }
      cx.lineCap = "round";
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i],
          g = (t - p.t) / 560;
        if (g >= 1) {
          sparks.splice(i, 1);
          continue;
        }
        const e = 1 - (1 - g) ** 3,
          r0 = 12 + 24 * e,
          r1 = r0 + 14 * (1 - g);
        cx.strokeStyle = css(p.c, 1 - g);
        cx.lineWidth = 3.2 * (1 - g) + 0.6;
        cx.beginPath();
        cx.moveTo(p.x + Math.cos(p.a) * r0, p.y + Math.sin(p.a) * r0);
        cx.lineTo(p.x + Math.cos(p.a) * r1, p.y + Math.sin(p.a) * r1);
        cx.stroke();
      }

      if (t - moved < 400 || energy > 0.5 || sparks.length || mag.size) raf = requestAnimationFrame(frame);
      else {
        lt = 0;
        acc = 0;
        cx.clearRect(0, 0, W, H);
      }
    };

    cleanups.push(() => {
      cancelAnimationFrame(raf);
      cx.clearRect(0, 0, W, H);
      mag.forEach((_, el) => (el.style.translate = ""));
    });
  }

  return () => {
    dead = true;
    ac.abort();
    intervals.forEach(clearInterval);
    observers.forEach((o) => o.disconnect());
    cleanups.forEach((fn) => fn());
  };
}
