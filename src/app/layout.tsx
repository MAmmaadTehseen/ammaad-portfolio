import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import Behaviour from "@/components/Behaviour";
import {
  bio,
  capabilities,
  education,
  experience,
  meta,
  profile,
  projects,
  services,
  stackGroups,
} from "@/content/site";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow-c",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: {
    default: meta.title,
    template: `%s — ${profile.short} Tehseen`,
  },
  description: meta.description,
  applicationName: meta.title,
  authors: [{ name: profile.name, url: profile.site }],
  creator: profile.name,
  keywords: [
    "full-stack engineer",
    "backend engineer",
    "Node.js",
    "Next.js",
    "TypeScript",
    "Prisma",
    "PostgreSQL",
    "Lahore",
    "Pakistan",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: profile.site,
    siteName: meta.title,
    title: meta.title,
    description: meta.description,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
    creator: "@MAmmaadTehseen",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1115" },
  ],
  colorScheme: "light dark",
};

/**
 * Runs before first paint. `js` lets the stylesheet hide what is about to be
 * animated in, and the stored channel is applied before anything is drawn, so
 * a returning recruiter never sees the client bio flash first. If the page
 * script has not taken over within five seconds (blocked, failed, very slow),
 * `js` comes off again and every reveal simply shows: nothing stays hidden
 * waiting on JavaScript.
 */
const PRE_PAINT = `(function(){var d=document.documentElement;d.classList.add('js');try{var c=localStorage.getItem('readout:channel');if(c==='client'||c==='recruiter'||c==='engineer')d.dataset.ch=c}catch(e){}setTimeout(function(){if(!d.classList.contains('ready'))d.classList.remove('js')},5000)})()`;

/**
 * One linked graph rather than a lone Person.
 *
 * The projects are the substance of this site, and none of them were
 * described to a machine at all. Structured data is the right channel for that
 * inventory: it carries every project's name, summary and stack without adding
 * a node to the DOM or a frame to the render.
 *
 * Only nodes that are true of every page belong here. ProfilePage is not: it
 * lives on the home page, because from the layout it declared every project
 * page a profile page as well.
 */
const SITE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${profile.site}/#website`,
      url: profile.site,
      name: meta.title,
      description: meta.description,
      inLanguage: "en",
      publisher: { "@id": `${profile.site}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${profile.site}/#person`,
      name: profile.name,
      alternateName: [profile.short, "Ammad Tehseen"],
      url: profile.site,
      image: `${profile.site}${profile.photo.src}`,
      jobTitle: profile.role,
      description: bio.recruiter.body,
      email: `mailto:${profile.email}`,
      knowsAbout: [
        ...capabilities,
        ...stackGroups.flatMap((group) => group.items),
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lahore",
        addressRegion: "Punjab",
        addressCountry: "PK",
      },
      // current employer and school: the two entity links Google most often
      // uses to connect a person to organisations it already knows. The
      // employer is only stated when the site names one.
      ...(experience[0].org ? { worksFor: { "@type": "Organization", name: experience[0].org } } : {}),
      alumniOf: { "@type": "EducationalOrganization", name: education.org },
      hasOccupation: experience.map((role) => ({
        "@type": "Occupation",
        name: role.role,
        occupationLocation: { "@type": "City", name: "Lahore" },
      })),
      sameAs: profile.socials.map((social) => social.href),
      // the freelance offer, stated to machines the same way it is to people
      makesOffer: services.map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service.title, description: service.body },
      })),
    },
    {
      "@type": "ItemList",
      "@id": `${profile.site}/#work`,
      name: "Selected work",
      numberOfItems: projects.length,
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.name,
          description: project.lede.recruiter,
          keywords: project.stack.join(", "),
          dateCreated: project.year,
          creator: { "@id": `${profile.site}/#person` },
          ...(project.links?.[0] ? { url: project.links[0].href } : {}),
        },
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // the pre-paint script sets `js` and the stored channel on this element
    // before React hydrates, so its attributes are expected to differ
    <html
      lang="en"
      data-ch="client"
      className={`${barlow.variable} ${barlowCondensed.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRE_PAINT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_SCHEMA) }}
        />
      </head>
      <body>
        <a className="skip" href="#top">
          Skip to content
        </a>
        {children}
        <canvas id="trail" aria-hidden="true" />
        <Behaviour />
      </body>
    </html>
  );
}
