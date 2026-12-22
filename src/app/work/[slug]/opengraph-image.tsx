import { ImageResponse } from "next/og";
import { TIERS, profile, projects, services } from "@/content/site";
import { OG, OG_CONTENT_TYPE, OG_SIZE, loadOgFonts } from "@/lib/og";
import { LK, lineOf, split } from "@/site/render";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

export async function generateImageMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find((entry) => entry.id === params.slug);
  return [
    {
      id: params.slug,
      size: OG_SIZE,
      contentType: OG_CONTENT_TYPE,
      alt: project ? `${project.name} — ${profile.name}` : profile.name,
    },
  ];
}

const HEX = { red: OG.red, blue: OG.blue, orange: OG.orange, teal: OG.teal };

/** A share card per project, so a link to one reads as that project rather than
 *  as the site in general. The project rides its own line, in its own colour. */
export default async function ProjectOgImage({ params }: { params: { slug: string } }) {
  const project = projects.find((entry) => entry.id === params.slug);
  const { fonts, displayFont, textFont } = await loadOgFonts();

  if (!project) {
    return new ImageResponse(<div style={{ width: "100%", height: "100%", background: OG.paper }} />, OG_SIZE);
  }

  const line = lineOf(project.id);
  const colour = HEX[line];
  const [title, sub] = split(project.name);
  const lede = project.lede.recruiter.length > 230 ? `${project.lede.recruiter.slice(0, 227).replace(/\s+\S*$/, "")}…` : project.lede.recruiter;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: OG.paper,
          padding: "56px 64px 0",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: textFont, fontSize: 22 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "5px 16px 5px 12px", borderRadius: 999, border: `2px solid ${OG.ink}`, color: OG.ink }}>
              <div style={{ width: 13, height: 13, borderRadius: 999, background:
                    project.tier === "open"
                      ? OG.paper
                      : project.tier === "closed"
                        ? `linear-gradient(90deg, ${OG.ink} 50%, ${OG.paper} 50%)`
                        : OG.ink, border: `3px solid ${OG.ink}` }} />
              {TIERS[project.tier].label}
            </div>
            <div style={{ display: "flex", padding: "6px 16px", borderRadius: 999, background: colour, color: line === "orange" ? OG.ink : "#fff" }}>
              {services[LK.indexOf(line)].title}
            </div>
            <span style={{ color: OG.muted }}>{project.year}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: displayFont, fontWeight: 700, fontSize: 30, color: OG.ink }}>
            <svg width="34" height="34" viewBox="0 0 28 28">
              <path d="M0 14H28" stroke={OG.red} strokeWidth="5" />
              <path d="M14 0V28" stroke={OG.blue} strokeWidth="5" />
              <circle cx="14" cy="14" r="8" fill={OG.disc} stroke={OG.ink} strokeWidth="3.5" />
            </svg>
            {profile.short} Tehseen
          </div>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 40,
            fontFamily: displayFont,
            fontWeight: 700,
            fontSize: title.length > 22 ? 84 : 112,
            lineHeight: 0.92,
            color: OG.ink,
          }}
        >
          {title}
        </div>
        {sub ? (
          <div style={{ display: "flex", marginTop: 12, fontFamily: displayFont, fontWeight: 600, fontSize: 40, color: OG.muted }}>{sub}</div>
        ) : null}
        <div style={{ display: "flex", marginTop: 24, maxWidth: 1040, fontFamily: textFont, fontSize: 27, lineHeight: 1.4, color: OG.ink }}>
          {lede}
        </div>

        <div style={{ position: "absolute", right: 64, bottom: 100, display: "flex", fontFamily: textFont, fontSize: 24, color: OG.muted }}>
          {profile.site.replace(/^https?:\/\/(www\.)?/, "")}
        </div>
        {/* the line the project sits on, running off both edges of the card */}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 58, height: 16, background: colour, display: "flex" }} />
        {[150, 420, 690, 960].map((x, i) => (
          <div
            key={x}
            style={{
              position: "absolute",
              left: x - (i === 2 ? 20 : 15),
              bottom: 58 + 8 - (i === 2 ? 20 : 15),
              width: i === 2 ? 40 : 30,
              height: i === 2 ? 40 : 30,
              borderRadius: 999,
              background: i === 2 ? OG.disc : "#fff",
              border: `${i === 2 ? 8 : 6}px solid ${OG.ink}`,
              display: "flex",
            }}
          />
        ))}
      </div>
    ),
    { ...OG_SIZE, fonts },
  );
}
