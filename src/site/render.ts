/* ============================================================
   The page, as HTML, built from src/content/site.ts at build time.

   Everything a visitor or a crawler can read is in this markup: all three
   channel bios, every project's three ledes, outcomes, internals and diagram.
   The browser script (behaviour.ts) only animates and wires up what is here;
   it never adds content, so the page reads the same with scripts off.
   ============================================================ */

import {
  CHANNELS,
  TIERS,
  about,
  alsoBuilt,
  bio,
  capabilities,
  certifications,
  contact,
  education,
  experience,
  openSource,
  type PullRequest,
  profile,
  projects,
  services,
  stackGroups,
} from "@/content/site";
import type { Cert, Channel, Project, Tier } from "@/content/site";

const ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ESC[c]);

/* ---------- lines: each service is a coloured line ---------- */
export const LK = ["red", "blue", "orange", "teal"] as const;
export type Line = (typeof LK)[number];

const byId: Record<string, Project> = Object.fromEntries(projects.map((p) => [p.id, p]));
const svcOf = (id: string) => services.flatMap((s, i) => (s.proof.includes(id) ? [i] : []));
/** Projects no service names as proof still need a line to sit on. */
const EXTRA: Record<string, number> = {
  imanly: 0,
  ethergreen: 0,
  lumaya: 0,
  "kennel-ops": 0,
  junassan: 0,
  "ai-manager": 1,
  "case-study-generator": 1,
  "destiny-ai": 1,
  "finance-manager": 2,
  jarvis: 2,
  "namaz-reminder": 2,
  "rain-alert": 2,
};
export const lineOf = (id: string): Line => {
  const s = svcOf(id);
  return LK[s.length ? s[0] : (EXTRA[id] ?? 0)];
};
/** Station names on the map and the service strips, where the full name will not fit. */
const SHORT: Record<string, string> = {
  tomodomo: "TomoDomo",
  "go-lancer": "Go Lancer",
  insyteiq: "InsyteIQ",
  "oncology-trial-matcher": "Trial Matcher",
  algoricum: "Algoricum",
  "ai-labs": "AI Labs",
  "ai-meeting-platform": "Meetings",
  "discover-live": "Discover Live",
  "employee-milestones": "Milestones",
  "company-erp": "ERP audit",
};
export const split = (n: string): [string, string] => {
  const i = n.indexOf(" — ");
  return i < 0 ? [n, ""] : [n.slice(0, i), n.slice(i + 3)];
};
const WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
const word = (n: number) => WORDS[n] ?? String(n);

const CH: Channel[] = ["client", "recruiter", "engineer"];
const lede = (p: Project, cls = "ld") => CH.map((c) => `<p class="${cls} ch c-${c}">${esc(p.lede[c])}</p>`).join("");
const tier = (t: Tier) => `<span class="tier ${t}" title="${esc(TIERS[t].note)}">${esc(TIERS[t].label)}</span>`;
const chips = (a: string[]) => `<div class="chips">${a.map((x) => `<span>${esc(x)}</span>`).join("")}</div>`;
const links = (p: Project) =>
  (p.links ?? [])
    .map((l) => `<a class="go" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`)
    .join("");
const writeup = (p: Project) =>
  `<a class="wl" href="/work/${esc(p.id)}">Full write-up<span class="sr"> on ${esc(split(p.name)[0])}</span> <span aria-hidden="true">→</span></a>`;

const ICON = {
  cal: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  chat: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/></svg>',
  mail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  merge: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="5" r="2.6"/><circle cx="6" cy="19" r="2.6"/><circle cx="18" cy="13" r="2.6"/><path d="M6 8v8M6 8c0 3.4 3 5 9 5"/></svg>',
  quote: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 18V12.4C3 8.6 5 6 9 5l.8 2C7.7 7.8 6.7 9 6.600 11H10v7zm11 0v-5.6C14 8.600 16 6 20 5l.8 2c-2.1.8-3.1 2-3.2 4H21v7z"/></svg>',
  star: '<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.9 7.6 3.9 10.9 12 12-8.1 1.1-11.1 4.4-12 12-.9-7.6-3.9-10.9-12-12 8.1-1.1 11.1-4.4 12-12z"/></svg>',
};

/* ---------- architecture diagrams, drawn as transit lines ---------- */
type Pt = { x: number; y: number };
const GX = 150,
  GY = 108,
  PX = 80,
  PY = 40;

/** Octilinear routing: level, upright or at 45°, never at an odd angle. */
function route(a: Pt, b: Pt): Pt[] {
  const dx = b.x - a.x,
    dy = b.y - a.y,
    ax = Math.abs(dx),
    ay = Math.abs(dy);
  if (!dx || !dy || ax === ay) return [a, b];
  // labels sit under each station, so an edge climbing to a higher row leaves
  // its source on the diagonal and arrives level; one dropping goes level first
  if (ax > ay)
    return dy < 0
      ? [a, { x: a.x + Math.sign(dx) * ay, y: b.y }, b]
      : [a, { x: b.x - Math.sign(dx) * ay, y: a.y }, b];
  return [a, { x: a.x, y: b.y - Math.sign(dy) * ax }, b];
}
const plen = (pts: Pt[]) => pts.slice(1).reduce((s, q, i) => s + Math.hypot(q.x - pts[i].x, q.y - pts[i].y), 0);

function flowSVG(p: Project) {
  const f = p.flow;
  if (!f) return "";
  const cols = Math.max(...f.nodes.map((n) => n.col)),
    W = PX * 2 + (cols - 1) * GX,
    H = PY + 2 * GY + 66;
  const pos: Record<string, Pt> = {};
  f.nodes.forEach((n) => (pos[n.id] = { x: PX + (n.col - 1) * GX, y: PY + (n.row - 1) * GY }));
  let e = "",
    pk = "",
    lb = "";
  f.edges.forEach((ed, i) => {
    const a = pos[ed.from],
      b = pos[ed.to];
    if (!a || !b) return;
    const pts = route(a, b),
      d = "M" + pts.map((q) => q.x + " " + q.y).join("L");
    e += `<path d="${d}"${ed.dashed ? ' class="ds"' : ""}/>`;
    // the packets are hidden, and removed by the page script, when motion is reduced
    pk += `<circle class="pk" r="4.5"><animateMotion dur="${Math.max(1.4, plen(pts) / 75).toFixed(2)}s" begin="-${((i * 0.83) % 2).toFixed(2)}s" repeatCount="indefinite" path="${d}"/></circle>`;
    if (ed.label) {
      let bi = 0,
        bl = 0;
      for (let k = 1; k < pts.length; k++) {
        const l = Math.hypot(pts[k].x - pts[k - 1].x, pts[k].y - pts[k - 1].y);
        if (l > bl) {
          bl = l;
          bi = k;
        }
      }
      const m = { x: (pts[bi].x + pts[bi - 1].x) / 2, y: (pts[bi].y + pts[bi - 1].y) / 2 };
      lb += `<text class="el" x="${m.x}" y="${m.y - 10}">${esc(ed.label)}</text>`;
    }
  });
  // a straight vertical edge would run through the upper station's label: move that label beside the line
  const side: Record<string, "start" | "end"> = {},
    byN = Object.fromEntries(f.nodes.map((n) => [n.id, n]));
  f.edges.forEach((ed) => {
    const a = byN[ed.from],
      b = byN[ed.to];
    if (a && b && a.col === b.col) {
      const u = a.row < b.row ? a : b;
      side[u.id] = u.col === cols ? "end" : "start";
    }
  });
  const nodes = f.nodes
    .map((n) => {
      const { x, y } = pos[n.id];
      const shape =
        n.kind === "service"
          ? `<rect class="n-s" x="${x - 16}" y="${y - 10}" width="32" height="20" rx="10"/>`
          : n.kind === "store"
            ? `<rect class="n-d" x="${x - 10}" y="${y - 10}" width="20" height="20" rx="4"/>`
            : `<circle class="n-${n.kind === "worker" ? "w" : "e"}" cx="${x}" cy="${y}" r="10"/>`;
      if (side[n.id]) {
        const tx = x + (side[n.id] === "end" ? -20 : 20),
          st = `style="text-anchor:${side[n.id]}"`;
        return (
          shape +
          `<text ${st} x="${tx}" y="${y + 30}">${esc(n.label)}</text>` +
          (n.sub ? `<text class="sb" ${st} x="${tx}" y="${y + 48}">${esc(n.sub)}</text>` : "")
        );
      }
      return (
        shape +
        `<text x="${x}" y="${y + 32}">${esc(n.label)}</text>` +
        (n.sub ? `<text class="sb" x="${x}" y="${y + 50}">${esc(n.sub)}</text>` : "")
      );
    })
    .join("");
  return `<svg class="flow" viewBox="0 0 ${W} ${H}" style="max-width:${W}px" role="img" aria-label="Architecture of ${esc(split(p.name)[0])}">${e}${pk}${nodes}${lb}</svg>`;
}

const caption = (p: Project) =>
  `<figcaption><b>How it fits together <span class="swipe mut">· swipe to follow the line →</span></b><span>${
    p.tier === "closed"
      ? "Private source — the architecture stands in for a screenshot"
      : p.tier === "open"
        ? "Source is public on GitHub"
        : "Shipped and running in production"
  }</span></figcaption>`;
const figure = (p: Project, reveal = true) =>
  p.flow ? `<figure class="dg"${reveal ? " data-r" : ""}>${caption(p)}<div class="scroll">${flowSVG(p)}</div></figure>` : "";
const ul = (a: string[]) => `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;

/** Outcomes for clients and recruiters, internals for engineers; whichever exists fills in for the other. */
function lists(p: Project) {
  const o = p.outcomes?.length ? p.outcomes : null,
    n = p.internals?.length ? p.internals : null;
  let h = "";
  if (o)
    h += `<div class="ls ch c-client c-recruiter${n ? "" : " c-engineer"}"><h4><span class="ch c-client">What it does for the business</span><span class="ch c-recruiter c-engineer">Outcomes</span></h4>${ul(o)}</div>`;
  if (n) h += `<div class="ls ch c-engineer${o ? "" : " c-client c-recruiter"}"><h4>Under the hood</h4>${ul(n)}</div>`;
  return h;
}

/* ---------- shell: nav and footer, shared by every page ---------- */
function nav(home: boolean) {
  const to = (id: string) => (home || id === "contact" ? `#${id}` : `/#${id}`);
  return `<header class="nav">
  <div class="wrap">
    <a class="brand" href="${home ? "#top" : "/"}" aria-label="${esc(profile.short)} Tehseen, ${home ? "back to start" : "home"}">
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><path d="M0 14H28" style="stroke:var(--red)" stroke-width="5"/><path d="M14 0V28" style="stroke:var(--blue)" stroke-width="5"/><circle cx="14" cy="14" r="8" style="fill:var(--disc);stroke:var(--ink)" stroke-width="3.5"/></svg>
      ${esc(profile.short)} Tehseen
    </a>
    <nav class="links" aria-label="Sections">
      <a href="${to("lines")}">Services</a><a href="${to("work")}">Work</a><a class="xl" href="${to("open-source")}">Open source</a><a href="${to("timetable")}">Experience</a><a href="${to("about")}">About</a><a href="${to("contact")}">Contact</a>
    </nav>
    <div class="sw" role="group" aria-label="Who is reading">
      <span class="pill" aria-hidden="true"></span>
      ${CHANNELS.map((c) => `<button type="button" data-c="${c.id}" aria-pressed="false">${esc(c.label)}</button>`).join("")}
    </div>
    <a class="hire" href="#contact">Hire me</a>
    <i class="prog" aria-hidden="true"></i>
  </div>
</header>`;
}

function footer() {
  const host = profile.site.replace(/^https?:\/\/(www\.)?/, "");
  return `<footer class="wrap" data-line="red">
  <div class="term" aria-hidden="true"><i></i><b></b><span>End of the line</span></div>
  <div class="foot">
    <span>© ${new Date().getFullYear()} ${esc(profile.name)} · ${esc(profile.location)}</span>
    <span><a href="${esc(profile.site)}">${esc(host)}</a> · <a href="#top">Back to the start ↑</a></span>
  </div>
</footer>`;
}

/* ---------- hero: the network map, with the portrait in the interchange ---------- */
function map() {
  const T = services.map((s) => s.title);
  const LINES: { k: Line; d: string; pill: [string, number, number, "end" | "middle"]; d0: number; loop?: boolean }[] = [
    { k: "red", d: "M20 330H700", pill: [T[0], 700, 356, "end"], d0: 0 },
    { k: "blue", d: "M360 22V646", pill: [T[1], 344, 34, "end"], d0: 0.15 },
    { k: "orange", d: "M70 620L650 40", pill: [T[2], 634, 28, "end"], d0: 0.3 },
    { k: "teal", d: "M565 245V415L445 535H275L155 415V245L275 125H445Z", pill: [T[3], 532, 456, "middle"], d0: 0.45, loop: true },
  ];
  /** [project, station x, y, label x, y, label anchor] */
  const ST: [string, number, number, number, number, "start" | "middle" | "end"][] = [
    ["go-lancer", 64, 330, 64, 362, "middle"],
    ["tomodomo", 155, 330, 141, 316, "end"],
    ["company-erp", 215, 185, 201, 172, "end"],
    ["insyteiq", 640, 330, 640, 314, "middle"],
    ["oncology-trial-matcher", 360, 62, 378, 68, "start"],
    ["algoricum", 360, 500, 378, 506, "start"],
    ["ai-labs", 360, 600, 378, 606, "start"],
    ["discover-live", 580, 110, 564, 102, "end"],
    ["ai-meeting-platform", 215, 475, 233, 482, "start"],
    ["employee-milestones", 130, 560, 148, 567, "start"],
  ];
  const st = ST.map(([id, x, y], i) => {
    const two = svcOf(id).length > 1,
      p = byId[id],
      [t] = split(p.name);
    // what the hover card says, per channel; the card is filled from these, never from a second copy of the data
    const data = `data-t="${esc(t)}" data-m="${esc(TIERS[p.tier].label)} · ${esc(p.year)} · ${esc(p.role)}" ${CH.map((c) => `data-l-${c}="${esc(p.lede[c])}"`).join(" ")}`;
    return `<a class="st${two ? " x" : ""}" href="#p-${id}" ${data} style="--d:${(1.1 + i * 0.07).toFixed(2)}s" aria-label="${esc(t)}"><circle cx="${x}" cy="${y}" r="${two ? 12 : 9}"/></a>`;
  }).join("");
  const lb = ST.map(
    ([id, , , lx, ly, a], i) =>
      `<text class="lb" x="${lx}" y="${ly}" text-anchor="${a}" style="--d:${(1.3 + i * 0.07).toFixed(2)}s">${esc(SHORT[id])}</text>`,
  ).join("");
  // the page script measures each pill to its text; this estimate holds until then, and for good without scripts
  const pill = (l: (typeof LINES)[number]) => {
    const [txt, x, y, a] = l.pill,
      w = txt.length * 5.9,
      left = a === "end" ? x - w : x - w / 2;
    return `<g class="pl ${l.k}" style="--d:${(1.6 + l.d0).toFixed(2)}s"><rect x="${(left - 12).toFixed(1)}" y="${y - 18}" width="${(w + 24).toFixed(1)}" height="27" rx="13.5" style="fill:var(--${l.k})"/><text x="${x}" y="${y}" text-anchor="${a}">${esc(txt)}</text></g>`;
  };
  return `<svg viewBox="0 0 720 660" role="img" aria-label="Network map: four service lines meet at a central interchange holding a portrait">
    <defs><clipPath id="cp"><circle cx="360" cy="330" r="128"/><rect x="195" y="0" width="330" height="250"/></clipPath></defs>
    <g class="lay" data-z="-1">
      <path class="rv" d="M-30 560C90 520 170 640 300 628S520 540 760 590"/>
      <text class="rvl" x="560" y="600">Ravi</text>
      ${LINES.map((l) => `<path class="ln" pathLength="1" d="${l.d}"${l.loop ? ' data-loop="1"' : ""} style="stroke:var(--${l.k});--d:${l.d0}s"/>`).join("")}
      <g id="trains"></g>
      ${st}
    </g>
    <g class="hub">
      <circle class="hub-ring" cx="360" cy="330" r="136"/><circle class="hub-disc" cx="360" cy="330" r="128"/>
      <g class="lay" data-z="1"><image class="face" href="/ammaad.webp" x="195" y="128" width="330" height="330" clip-path="url(#cp)" preserveAspectRatio="xMidYMid meet"/></g>
    </g>
    <g class="lay" data-z="-1">${lb}
      ${LINES.map(pill).join("")}
    </g>
  </svg><div class="tip" id="tip" role="tooltip"></div>`;
}

function hero() {
  const [first, ...rest] = profile.name.split(" ");
  return `<section class="wrap hero" id="hero">
    <div class="h-head">
      <div class="where">
        <span class="live"><i></i>${esc(profile.availableNote)}</span>
        <span>${esc(profile.location)} · remote, any timezone</span>
      </div>
      <h1><span class="l" style="--i:0"><span>${esc(first)}</span></span> <span class="l" style="--i:1"><span>${esc(rest.join(" "))}</span></span></h1>
      <p class="role">${esc(profile.role)} <b>·</b> ${esc(profile.discipline.split(" · ").pop())}</p>
    </div>
    <div class="map" id="map">${map()}</div>
    <div class="h-body">
      <div class="reading">
        <span class="lab">Reading as</span>
        ${CHANNELS.map((c) => `<span class="hint ch c-${c.id}">${esc(c.hint)}</span>`).join("")}
      </div>
      ${CH.map((c) => `<div class="bio ch c-${c}"><p class="lede">${esc(bio[c].lede)}</p><p>${esc(bio[c].body)}</p></div>`).join("")}
      <div class="cta">
        <a class="btn p" href="${esc(profile.booking)}" target="_blank" rel="noopener">${ICON.cal}Book a 30-minute call</a>
        <a class="btn" href="#work">See the work</a>
      </div>
    </div>
  </section>`;
}

/* ---------- aura band: status cards over drifting colour, then two counter-running rows ---------- */
function aura() {
  const FX = ["s", "g1", "o", "g2"];
  const run = capabilities.map((c, i) => `<span class="${FX[i % 4]}"><b>${esc(c)}</b>${ICON.star}</span>`).join("");
  const run2 = stackGroups
    .flatMap((g) => g.items)
    .map((x, i) => `<span><i style="--k:var(--${LK[i % 4]})"></i>${esc(x)}</span>`)
    .join("");
  const city = profile.location.split(",")[0];
  return `<section class="aura dark" data-line="disc" aria-label="Status and capabilities">
    <div class="glow" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div class="grain" aria-hidden="true"></div>
    <div class="wrap stat">
      <div class="c" style="--k:var(--teal)"><small>Now</small><p>Delivering client platforms end to end</p></div>
      <div class="c f" style="--k:var(--disc)"><small>Next service</small><p id="flap" data-caps="${esc(JSON.stringify(capabilities))}">${esc(capabilities[0])}</p></div>
      <div class="c" style="--k:var(--blue)"><small>Local time in ${esc(city)}</small><p><span id="clk" data-tz="${esc(profile.timezone)}">UTC+5</span> <span id="diff" class="mut"></span></p></div>
    </div>
    <div class="rows">
      <div class="mq" id="mq">${run}${run.replace(/<span class/g, '<span aria-hidden="true" class')}</div>
      <div class="mq rev" id="mq2" aria-hidden="true">${run2}${run2}</div>
    </div>
  </section>`;
}

function lines() {
  const svc = services
    .map(
      (s, i) => `
  <article class="line" style="--lc:var(--${LK[i]})" data-line="${LK[i]}">
    <h3 class="tag"><i></i>${esc(s.title)}</h3>
    <p>${esc(s.body)}</p>
    <div class="strip"><i class="trk"></i>${s.proof
      .map((id, j) => {
        const other = svcOf(id).filter((k) => k !== i);
        return `<a class="sp${other.length ? " x" : ""}" href="#p-${esc(id)}" style="--i:${j}"><i class="dot"></i><b>${esc(SHORT[id] || split(byId[id].name)[0])}</b>${other.length ? `<em>Change for ${esc(services[other[0]].title)}</em>` : ""}</a>`;
      })
      .join("")}</div>
  </article>`,
    )
    .join("");
  return `<section class="band dark" id="lines" data-line="orange">
    <div class="wrap">
      <div class="sh">
        <h2 data-split>${word(services.length)} lines, one network</h2>
        <p>What a client can hire me for. Each line runs through the projects that prove it; where a project sits on two lines, it is an interchange.</p>
      </div>
      <div class="lines" id="svc">${svc}</div>
    </div>
  </section>`;
}

function work() {
  const feat = projects.filter((p) => p.featured);
  const more = projects.filter((p) => p.depth === "showcase" && !p.featured);
  const short = projects.filter((p) => p.depth === "short");

  const featured = feat
    .map((p) => {
      const [t, sub] = split(p.name),
        lk = lineOf(p.id);
      return `<article class="proj" id="p-${esc(p.id)}" data-lc="${lk}" style="--lc:var(--${lk})">
    <i class="stop" aria-hidden="true"></i>
    <div class="meta">${tier(p.tier)}<span><i class="ln-dot"></i> ${esc(services[LK.indexOf(lk)].title)}</span><span>${esc(p.year)}</span><span>${esc(p.role)}</span></div>
    <h3 data-r>${esc(t)}</h3>${sub ? `<p class="sub">${esc(sub)}</p>` : ""}
    <div data-r>${lede(p)}</div>
    <div class="cols" data-r>
      <div>${lists(p)}</div>
      <div><h4 class="stk">Stack</h4>${chips(p.stack)}${links(p)}<div>${writeup(p)}</div></div>
    </div>
    ${figure(p)}
  </article>`;
    })
    .join("");

  const cards = more
    .map((p) => {
      const [t, sub] = split(p.name),
        lk = lineOf(p.id);
      return `<article class="card" id="p-${esc(p.id)}" data-tier="${p.tier}" style="--lc:var(--${lk});--vt:c-${esc(p.id)}">
    <div class="meta">${tier(p.tier)}<span><i class="ln-dot"></i> ${esc(p.year)}</span><span>${esc(p.role)}</span></div>
    <div><h3>${esc(t)}</h3>${sub ? `<p class="sub">${esc(sub)}</p>` : ""}</div>
    ${lede(p)}
    ${chips(p.stack)}
    <details><summary>See how it fits together</summary><div class="body">${lists(p)}${figure(p, false)}<div>${links(p)}${writeup(p)}</div></div></details>
  </article>`;
    })
    .join("");

  const opts = (
    [["all", "All", more.length], ...(["live", "open", "closed"] as Tier[]).map((t) => [t, TIERS[t].label, more.filter((p) => p.tier === t).length])] as [
      string,
      string,
      number,
    ][]
  ).filter((o) => o[2]);
  const filt = opts
    .map(([k, l, n]) => `<button type="button" data-f="${k}" aria-pressed="${k === "all"}">${esc(l)}<small>${n}</small></button>`)
    .join("");

  const rows =
    short
      .map((p) => {
        const [t, sub] = split(p.name);
        return `<article class="row" id="p-${esc(p.id)}" style="--lc:var(--${lineOf(p.id)})" data-r>
    <div class="meta" style="margin:0">${tier(p.tier)}<span>${esc(p.year)}</span><span>${esc(p.role)}</span></div>
    <h4>${esc(t)}${sub ? ` <span class="mut" style="font-weight:600">— ${esc(sub)}</span>` : ""}</h4>
    ${lede(p, "")}
    ${chips(p.stack)}<div>${links(p)}${writeup(p)}</div>
  </article>`;
      })
      .join("") +
    `<div class="also" data-r>${alsoBuilt.map((a) => `<div><b>${esc(a.name)}</b><p class="mut">${esc(a.note)}</p></div>`).join("")}</div>`;

  return `<section class="band" id="work" data-line="blue">
    <div class="wrap">
      <div class="sh">
        <h2 data-split>Selected work, station by station</h2>
        <p><span class="tier live">Live</span> in production, <span class="tier open">Open</span> source on GitHub, <span class="tier closed">Closed</span> private source, so you get an animated architecture diagram instead of a screenshot.</p>
      </div>
      <div class="feat" id="feat"><div class="route" aria-hidden="true"><i class="fill"></i><i class="train"></i></div>${featured}</div>
      <div class="more">
        <div class="sh"><h3 data-split>More stops on the network</h3><p>${word(more.length)} more platforms, each with how it fits together one tap away.</p></div>
        <div class="filt" id="filt" role="group" aria-label="Filter by disclosure">${filt}</div>
        <div class="grid" id="grid">${cards}</div>
      </div>
      <div class="small" id="small"><h3 data-split>Smaller builds and side projects</h3>${rows}</div>
    </div>
  </section>`;
}

/* ---------- open source: merged pull requests to other people's projects ----------
   The featured ones are cards; the rest sit in a <details>, so all of them are
   in the markup and the list opens with scripts off. What a maintainer said is a
   native popover behind a button, so it opens with scripts off too; the page script
   adds the hover and puts it beside the button. */
function contributions() {
  const all = openSource.projects;
  const total = all.reduce((n, p) => n + p.prs.length, 0),
    count = new Set(all.map((p) => p.partOf ?? p.name)).size;
  const no = (href: string) => `#${esc(href.split("/").pop())}`;
  const stars = (s?: string) => (s ? `<span>${esc(s)} stars</span>` : "");
  const qid = (href: string) => `said-${href.split("/").slice(3).join("-").toLowerCase()}`;
  const said = (name: string, r: PullRequest) =>
    r.quote
      ? `<button type="button" class="qb" popovertarget="${esc(qid(r.href))}">${ICON.quote}<span class="sr">What the maintainer said about ${esc(name)} ${no(r.href)}</span></button>`
      : "";

  const cards = all
    .flatMap((p) => p.prs.filter((r) => r.featured).map((r) => ({ p, r })))
    .map(
      ({ p, r }) => `<li class="card"${r.quote ? " data-said" : ""}>
      <div class="meta"><span class="mg">${ICON.merge}Merged</span>${stars(p.stars)}${said(p.name, r)}</div>
      <h3>${esc(p.name)}</h3>
      <p class="ld">${esc(r.what)}</p>
      <a class="wl" href="${esc(r.href)}" target="_blank" rel="noopener">Pull request ${no(r.href)}<span class="sr"> to ${esc(p.name)}, opens in a new tab</span> <span aria-hidden="true">↗</span></a>
    </li>`,
    )
    .join("");

  const rest = all
    .map((p) => ({ ...p, prs: p.prs.filter((r) => !r.featured) }))
    .filter((p) => p.prs.length)
    .map(
      (p) => `<li class="osg">
        <div class="osh"><h4>${esc(p.name)}</h4>${stars(p.stars)}</div>
        <ul>${p.prs
          .map(
            (r) =>
              `<li${r.quote ? " data-said" : ""}><a href="${esc(r.href)}" target="_blank" rel="noopener"><span>${esc(r.what)}</span><b>${no(r.href)}<span class="sr">, opens in a new tab</span> <span aria-hidden="true">↗</span></b></a>${said(p.name, r)}</li>`,
          )
          .join("")}</ul>
      </li>`,
    )
    .join("");

  const quotes = all
    .flatMap((p) => p.prs.map((r) => ({ p, r })))
    .map(({ p, r }) =>
      r.quote
        ? `<div class="qc" id="${esc(qid(r.href))}" popover role="dialog" aria-label="What the maintainer said about ${esc(p.name)} ${no(r.href)}">
        <div class="meta"><span class="mg">${ICON.merge}Merged</span><span>${esc(p.name)} ${no(r.href)}</span></div>
        <p class="qw">${esc(r.what)}</p>
        <figure><blockquote cite="${esc(r.quote.href)}">“${esc(r.quote.text)}”</blockquote><figcaption>${esc(r.quote.by)}</figcaption></figure>
        <a class="wl" href="${esc(r.quote.href)}" target="_blank" rel="noopener">View on GitHub<span class="sr">, opens in a new tab</span> <span aria-hidden="true">↗</span></a>
      </div>`
        : "",
    )
    .join("");

  return `<section class="band dark os" id="open-source" data-line="teal" style="--lc:var(--teal)">
    <div class="wrap">
      <div class="sh">
        <h2 data-split>${esc(openSource.title)}</h2>
        <div><p class="osn">${total} merged pull requests across ${count} open-source projects</p><p>${esc(openSource.note)}</p></div>
      </div>
      <ul class="grid" data-nomag data-r>${cards}</ul>
      ${rest ? `<details class="osd" data-nomag><summary><span class="sm">Show all ${total}</span><span class="sl">Show fewer</span></summary><ul class="osl">${rest}</ul></details>` : ""}
      <a class="go" href="${esc(openSource.all)}" target="_blank" rel="noopener">See all on GitHub ↗</a>
      ${quotes}
    </div>
  </section>`;
}

/* ---------- timetable: years across, roles as lines ---------- */
function timetable() {
  const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const d = new Date(),
    nowY = d.getFullYear() + d.getMonth() / 12;
  const pt = (s: string) => {
    if (/present/i.test(s)) return nowY;
    const m = s.match(/([A-Za-z]{3})\w*\s+(\d{4})/);
    if (m) return +m[2] + M.indexOf(m[1]) / 12;
    return +(s.match(/\d{4}/)?.[0] ?? nowY);
  };
  const per = (s: string) => s.split(/\s+—\s+/).map(pt);
  const A = 2020,
    B = Math.max(2027, Math.ceil(nowY + 0.1)),
    pc = (y: number) => ((y - A) / (B - A)) * 100;
  const degree = education.degree.replace(/\s*\(.*\)/, "");
  const rows = [
    { t: education.org, s: degree, p: per(education.period), k: "teal", now: false },
    ...experience
      .slice()
      .reverse()
      .map((x, i) => ({
        // with the employer left unnamed, the role leads and its stack follows
        t: x.org || x.role.replace(/\s*\(.*\)/, ""),
        s: x.org ? x.role.replace(/\s*\(.*\)/, "") : (x.role.match(/\((.*)\)/) || [])[1] || "",
        p: per(x.period),
        k: i ? "red" : "blue",
        now: /present/i.test(x.period),
      })),
  ];
  const yrs = Array.from({ length: B - A }, (_, i) => A + i);
  // a running role ends at "now"; the page script moves that end on as time passes
  const tl =
    `<div class="axis" style="grid-template-columns:repeat(${yrs.length},minmax(0,1fr))">${yrs.map((y) => `<span>${y}</span>`).join("")}</div>` +
    rows
      .map(
        (r, i) =>
          `<div class="tr-row"><div><b>${esc(r.t)}</b><small>${esc(r.s)}</small></div><div class="trk2"><i class="bar${r.now ? " cur" : ""}"${r.now ? ` data-s="${r.p[0].toFixed(3)}"` : ""} style="--lc:var(--${r.k});--i:${i};left:${pc(r.p[0]).toFixed(2)}%;width:${(pc(r.p[1]) - pc(r.p[0])).toFixed(2)}%"></i></div></div>`,
      )
      .join("");
  const jobs =
    experience
      .map(
        (x, i) => `<article class="job" data-r style="--lc:var(--${i ? "blue" : "red"})">
      <h3>${esc(x.role)}</h3><p class="org">${x.org ? `${esc(x.org)} · ` : ""}${esc(x.location)}</p><p class="when">${esc(x.period)}</p>
      <ul>${x.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></article>`,
      )
      .join("") +
    `<div class="job edu" data-r><h3>${esc(education.degree)}</h3><span>${esc(education.org)}</span><span class="mut">${esc(education.period)}</span></div>`;
  return `<section class="band tt" id="timetable" data-line="red">
    <div class="wrap">
      <div class="sh"><h2 data-split>Timetable</h2><p>${word(experience.length)} roles shipping production platforms on MERN and Next.js, after a degree in information technology.</p></div>
      <div class="tl" id="tl" data-r data-a="${A}" data-b="${B}">${tl}</div>
      <div class="jobs" id="jobs">${jobs}</div>
      ${certs()}
    </div>
  </section>`;
}

/* ---------- certifications, drawn as tickets ----------
   A lone certificate is one ticket. An issuer with several is one tile with
   the rest stacked behind it; the page script fans them out into the air on
   hover, focus or tap. Every certificate is a real link in the markup, so with
   scripts off the stack is simply a list under its tile. */
const CERT_LINE = ["blue", "red", "orange", "teal"];
const valid = (c: Cert) => `${esc(c.issued)}${c.expires ? ` · valid to ${esc(c.expires)}` : ""}`;
// a card in a stack is narrow, so its stub carries the issue date alone
const ticket = (c: Cert, over: string, title: string, compact = false) =>
  `<a class="tk" href="${esc(c.href)}" target="_blank" rel="noopener"><span class="ov"><i></i>${esc(over)}</span><b class="nm">${esc(title)}</b><span class="pf"></span><span class="ft"><span>${compact ? esc(c.issued) : valid(c)}</span><span class="vf">Verify ↗</span></span></a>`;

function certs() {
  const total = certifications.reduce((n, g) => n + g.certs.length, 0);
  const tiles = certifications
    .map((g, i) => {
      const lc = `--lc:var(--${CERT_LINE[i % CERT_LINE.length]})`;
      if (g.certs.length === 1) return `<li class="cert" data-r style="${lc}">${ticket(g.certs[0], g.issuer, g.certs[0].name)}</li>`;
      const dates = [...new Set(g.certs.map((c) => c.issued))].join(" · ");
      const cards = g.certs
        .map((c, k) => `<li class="dc" style="--k:${k}">${ticket(c, `${g.issuer}${c.level ? ` ${c.level}` : ""}`, c.short ?? c.name, true)}</li>`)
        .join("");
      return `<li class="cert deck" data-r data-deck data-nomag style="${lc}">
        <div class="tk face"><span class="ov"><i></i>${esc(g.issuer)}<em aria-hidden="true">×${g.certs.length}</em></span><b class="nm">${word(g.certs.length)} ${esc(g.issuer)} certifications</b><span class="sub" aria-hidden="true">${g.certs.map((c) => esc(c.short ?? c.name)).join(" · ")}</span><span class="pf"></span><span class="ft"><span>${esc(dates)}</span><span class="hint" aria-hidden="true"><span class="hm">Hover to spread them out</span><span class="ht">Tap to spread them out</span></span></span></div>
        <ul class="dk" style="--c:${(g.certs.length - 1) / 2}" aria-label="${esc(`${g.issuer} certifications`)}">${cards}</ul>
      </li>`;
    })
    .join("");
  return `<div class="certs" id="certs">
        <div class="cert-h"><h3>Certified</h3><p>${word(total)} certifications, each linked to the issuer's own record.</p></div>
        <ul class="cert-row">${tiles}</ul>
      </div>`;
}

function aboutSection() {
  const LC = ["red", "blue", "orange"];
  return `<section class="band" id="about" data-line="teal">
    <div class="wrap ab">
      <div class="passw" data-r>
        <div class="pass" id="pass">
          <div class="ph"><i class="lineX"></i><img src="/ammaad.webp" width="800" height="800" alt="${esc(profile.photo.alt)}" loading="lazy" decoding="async"><span class="chip"></span></div>
          <div class="info">
            <b>${esc(profile.name)}</b>
            <dl>
              <dt>Role</dt><dd>${esc(profile.role)}</dd>
              <dt>Based</dt><dd>${esc(profile.location)}</dd>
              <dt>Works</dt><dd>Remote, across any timezone</dd>
              <dt>Status</dt><dd>${esc(profile.availableNote)}</dd>
            </dl>
          </div>
          <i class="shine"></i>
        </div>
      </div>
      <div>
        <h2 data-split style="margin-bottom:20px">About</h2>
        <p class="big" data-r>${esc(about.lede)}</p>
        <div class="body" data-r>${about.body.map((b) => `<p>${esc(b)}</p>`).join("")}</div>
        <div class="appr">${about.approach
          .map((a, i) => `<div data-r style="--lc:var(--${LC[i % 3]})"><i></i><h3 class="h4">${esc(a.title)}</h3><p>${esc(a.body)}</p></div>`)
          .join("")}</div>
        <div class="now" data-r>
          <h3 class="h4">Right now</h3>
          ${ul(about.now)}
        </div>
      </div>
    </div>
  </section>`;
}

function depot() {
  return `<section class="band tt" id="stack" data-line="blue">
    <div class="wrap">
      <div class="sh"><h2 data-split>The depot</h2><p>The stack, grouped honestly by how often it is actually in my hands.</p></div>
      <div class="depot" id="depot">${stackGroups
        .map((g, i) => `<div class="dep g${i + 1}" data-r><div><h3>${esc(g.label)}</h3><p>${esc(g.note)}</p></div>${chips(g.items)}</div>`)
        .join("")}</div>
    </div>
  </section>`;
}

function contactSection() {
  return `<section class="band red" id="contact" data-line="disc">
    <div class="glow warm" aria-hidden="true"><i></i></div>
    <div class="grain" aria-hidden="true"></div>
    <div class="wrap">
      <h2 data-split>${esc(contact.lede)}</h2>
      <div class="ct">
        <div>
          <p class="lead">${esc(contact.body)}</p>
          <div class="acts">
            <a class="act" href="${esc(profile.booking)}" target="_blank" rel="noopener"><i>${ICON.cal}</i><span><b>Book a 30-minute call</b><small>Pick a slot on Calendly</small></span></a>
            <a class="act" href="https://wa.me/${esc(profile.whatsapp.number)}" target="_blank" rel="noopener"><i>${ICON.chat}</i><span><b>WhatsApp</b><small>${esc(profile.whatsapp.display)}</small></span></a>
            <div class="act"><i>${ICON.mail}</i><span><b><a href="mailto:${esc(profile.email)}" style="text-decoration:none">Email</a></b><small>${esc(profile.email)}</small></span><button class="copy" type="button" data-copy="${esc(profile.email)}">Copy</button></div>
          </div>
          <div class="soc">${profile.socials.map((s) => `<a href="${esc(s.href)}" target="_blank" rel="noopener me">${esc(s.label)} · ${esc(s.handle)}</a>`).join("")}</div>
        </div>
        <div>
          <h3 class="h4">What helps me reply well</h3>
          ${ul(contact.helpful)}
          <h3 class="h4">Honest about fit</h3>
          ${ul(contact.honest)}
        </div>
      </div>
    </div>
  </section>`;
}

/** The home page: the whole site on one map. */
export function homeHTML() {
  return (
    nav(true) +
    `<main id="top">${hero()}${aura()}${lines()}${work()}${contributions()}${timetable()}${aboutSection()}${depot()}${contactSection()}</main>` +
    footer()
  );
}

/** A project's own page: everything the home page folds away, unfolded. */
export function projectHTML(p: Project) {
  const i = projects.indexOf(p),
    prev = projects[i - 1],
    next = projects[i + 1];
  const [t, sub] = split(p.name),
    lk = lineOf(p.id);
  const stop = (q: Project, label: string, cls: string) =>
    `<a class="${cls}" href="/work/${esc(q.id)}" style="--lc:var(--${lineOf(q.id)})"><small>${label}</small><b>${esc(split(q.name)[0])}</b><span class="mut">${esc(split(q.name)[1] || q.role)}</span></a>`;
  return (
    nav(false) +
    `<main id="top">
  <article class="band pp" data-line="${lk}" style="--lc:var(--${lk})">
    <div class="wrap">
      <nav class="crumb" aria-label="Breadcrumb"><ol><li><a href="/">${esc(profile.short)} Tehseen</a></li><li><a href="/#work">Work</a></li><li aria-current="page">${esc(t)}</li></ol></nav>
      <div class="meta">${tier(p.tier)}<span><i class="ln-dot"></i> ${esc(services[LK.indexOf(lk)].title)}</span><span>${esc(p.year)}</span><span>${esc(p.role)}</span></div>
      <h1>${esc(t)}</h1>${sub ? `<p class="sub">${esc(sub)}</p>` : ""}
      <dl class="rd" data-r>${CHANNELS.map((c) => `<div class="c-${c.id}"><dt>${esc(c.label)}</dt><dd>${esc(p.lede[c.id])}</dd></div>`).join("")}</dl>
      <div class="cols" data-r>
        <div>${p.outcomes?.length ? `<div class="ls"><h2 class="h4">What it does for the business</h2>${ul(p.outcomes)}</div>` : ""}${
          p.internals?.length ? `<div class="ls"><h2 class="h4">Under the hood</h2>${ul(p.internals)}</div>` : ""
        }</div>
        <div><h2 class="stk">Stack</h2>${chips(p.stack)}${links(p)}</div>
      </div>
      ${figure(p)}
    </div>
  </article>
  <nav class="wrap pn" aria-label="More work">${prev ? stop(prev, "← Previous stop", "pv") : ""}${next ? stop(next, "Next stop →", "nx") : ""}</nav>
  ${contactSection()}
</main>` +
    footer()
  );
}
