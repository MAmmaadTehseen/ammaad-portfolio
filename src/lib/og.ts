import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

/** The light map palette from globals.css, as plain hex for the share cards. */
export const OG = {
  paper: "#ffffff",
  ink: "#121212",
  muted: "#575757",
  rule: "#e3e2dd",
  soft: "#f4f3ef",
  red: "#d7322b",
  blue: "#1d56c9",
  orange: "#ef8a17",
  teal: "#0d827c",
  disc: "#ffcd1f",
};

/**
 * Google serves TTF to plain clients and WOFF2 to modern ones; satori needs the
 * former. Every failure path falls back to the built-in font rather than taking
 * the build down over a share card.
 */
async function loadFont(family: string, weight: number) {
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}`, {
      headers: { "User-Agent": "Mozilla/4.0" },
    }).then((res) => res.text());
    const url = css.match(/src:\s*url\((.+?)\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((res) => res.arrayBuffer());
  } catch {
    return null;
  }
}

export async function loadOgFonts() {
  const [display, displaySemi, text] = await Promise.all([
    loadFont("Barlow+Condensed", 700),
    loadFont("Barlow+Condensed", 600),
    loadFont("Barlow", 500),
  ]);

  const fonts = [
    ...(display ? [{ name: "Barlow Condensed", data: display, weight: 700 as const, style: "normal" as const }] : []),
    ...(displaySemi
      ? [{ name: "Barlow Condensed", data: displaySemi, weight: 600 as const, style: "normal" as const }]
      : []),
    ...(text ? [{ name: "Barlow", data: text, weight: 500 as const, style: "normal" as const }] : []),
  ];

  return {
    fonts: fonts.length ? fonts : undefined,
    displayFont: display ? "Barlow Condensed" : "sans-serif",
    textFont: text ? "Barlow" : "sans-serif",
  };
}

/**
 * The cut-out portrait as a data URI. Satori cannot decode WebP, so a PNG copy
 * lives beside this file, read at build time and never served on its own.
 */
export async function loadFace() {
  try {
    const png = await readFile(join(process.cwd(), "src/lib/og-face.png"));
    return `data:image/png;base64,${png.toString("base64")}`;
  } catch {
    return null;
  }
}
