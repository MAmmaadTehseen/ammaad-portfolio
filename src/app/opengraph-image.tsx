import { ImageResponse } from "next/og";
import { profile, services } from "@/content/site";
import { OG, OG_CONTENT_TYPE, OG_SIZE, loadFace, loadOgFonts } from "@/lib/og";

export const alt = `${profile.name} — ${profile.role} in ${profile.location}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const LINE = [OG.red, OG.blue, OG.orange, OG.teal];

/**
 * The share card. Without one, every link posted to LinkedIn, X or WhatsApp
 * renders as a bare URL. Same map as the site: the four service lines cross at
 * a yellow interchange holding the portrait.
 */
export default async function OpengraphImage() {
  const [{ fonts, displayFont, textFont }, face] = await Promise.all([loadOgFonts(), loadFace()]);
  const [first, ...rest] = profile.name.split(" ");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: OG.paper, position: "relative" }}>
        {/* the network, cropped around the interchange */}
        <svg width="600" height="630" viewBox="60 15 600 630" style={{ position: "absolute", left: 600, top: 0 }}>
          <path d="M-30 560C90 520 170 640 300 628S520 540 760 590" fill="none" stroke="#e2edf9" strokeWidth="46" strokeLinecap="round" />
          <path d="M20 330H760" fill="none" stroke={OG.red} strokeWidth="16" strokeLinecap="round" />
          <path d="M360 -20V700" fill="none" stroke={OG.blue} strokeWidth="16" />
          <path d="M40 650L700 -10" fill="none" stroke={OG.orange} strokeWidth="16" />
          <path d="M565 245V415L445 535H275L155 415V245L275 125H445Z" fill="none" stroke={OG.teal} strokeWidth="16" strokeLinejoin="round" />
          {[
            [155, 330],
            [640, 330],
            [360, 62],
            [580, 110],
            [215, 475],
            [360, 600],
            [130, 560],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="11" fill="#fff" stroke={OG.ink} strokeWidth="5" />
          ))}
          <circle cx="360" cy="330" r="140" fill={OG.ink} />
          <circle cx="360" cy="330" r="131" fill={OG.disc} />
        </svg>
        {face ? (
          <div
            style={{
              position: "absolute",
              left: 769,
              top: 184,
              width: 262,
              height: 262,
              borderRadius: 999,
              overflow: "hidden",
              display: "flex",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={face} width={338} height={338} style={{ position: "absolute", left: -38, top: -76 }} alt="" />
          </div>
        ) : null}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 640,
            height: "100%",
            padding: "60px 0 56px 64px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: textFont, fontSize: 24, color: OG.ink }}>
            <div style={{ width: 14, height: 14, borderRadius: 999, background: OG.teal }} />
            {profile.availableNote}
            <span style={{ color: OG.muted }}>· {profile.location}</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", flexDirection: "column", fontFamily: displayFont, fontWeight: 700, fontSize: 96, lineHeight: 0.92, color: OG.ink }}>
              <span>{first}</span>
              <span>{rest.join(" ")}</span>
            </div>
            <div style={{ display: "flex", marginTop: 22, fontFamily: displayFont, fontWeight: 600, fontSize: 38, color: OG.ink }}>
              <span>{profile.role}</span>
              <span style={{ color: OG.red, margin: "0 12px" }}>·</span>
              <span>{profile.discipline.split(" · ").pop()}</span>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, maxWidth: 560 }}>
            {services.map((service, i) => (
              <div
                key={service.title}
                style={{
                  display: "flex",
                  padding: "6px 16px",
                  borderRadius: 999,
                  background: LINE[i % 4],
                  color: i % 4 === 2 ? OG.ink : "#fff",
                  fontFamily: textFont,
                  fontSize: 21,
                }}
              >
                {service.title}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts },
  );
}
