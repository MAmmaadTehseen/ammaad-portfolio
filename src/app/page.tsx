import { certifications, meta, profile } from "@/content/site";
import { homeHTML } from "@/site/render";

/**
 * Google requires a ProfilePage to name its mainEntity. The person's full node
 * is in the layout's graph; name and sameAs are repeated here so the required
 * field never depends on an @id reference resolving across two script blocks.
 */
const PROFILE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${profile.site}/#profile`,
  url: profile.site,
  name: meta.title,
  inLanguage: "en",
  isPartOf: { "@id": `${profile.site}/#website` },
  mainEntity: {
    "@type": "Person",
    "@id": `${profile.site}/#person`,
    name: profile.name,
    url: profile.site,
    image: `${profile.site}${profile.photo.src}`,
    sameAs: profile.socials.map((social) => social.href),
    hasCredential: certifications.flatMap((group) =>
      group.certs.map((cert) => ({
        "@type": "EducationalOccupationalCredential",
        name: cert.name,
        credentialCategory: "certification",
        url: cert.href,
        recognizedBy: { "@type": "Organization", name: group.issuer },
      })),
    ),
  },
};

/**
 * The whole page is server-rendered HTML built from site.ts: all three channel
 * bios and every project's three readings ship in it, and the channel switch
 * only changes which of them CSS shows. Do not turn that into conditional
 * rendering; it would hide two thirds of the writing from crawlers.
 */
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PROFILE_SCHEMA) }}
      />
      <div dangerouslySetInnerHTML={{ __html: homeHTML() }} />
    </>
  );
}
