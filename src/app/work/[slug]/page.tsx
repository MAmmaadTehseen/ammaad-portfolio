import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { profile, projects } from "@/content/site";
import { projectHTML } from "@/site/render";

/** Every project is known at build time, so nothing here is ever dynamic. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.id === slug);
  if (!project) return {};

  // the root layout appends "— Ammaad Tehseen" via its title template, so the
  // page title here is the bare project name; the social titles are not
  // templated, so they carry the full string themselves
  const title = `${project.name} — ${profile.short} Tehseen`;
  const description = `${project.lede.recruiter} Built with ${project.stack.slice(0, 6).join(", ")}.`;

  return {
    title: project.name,
    description,
    alternates: { canonical: `/work/${project.id}` },
    openGraph: {
      type: "article",
      url: `${profile.site}/work/${project.id}`,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex((entry) => entry.id === slug);
  const project = projects[index];
  if (!project) notFound();

  const url = `${profile.site}/work/${project.id}`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: project.name,
        headline: project.name,
        description: project.lede.recruiter,
        keywords: project.stack.join(", "),
        dateCreated: project.year,
        url,
        creator: { "@id": `${profile.site}/#person` },
        author: { "@id": `${profile.site}/#person` },
        ...(project.links?.[0] ? { sameAs: project.links.map((link) => link.href) } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: profile.site },
          { "@type": "ListItem", position: 2, name: project.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div dangerouslySetInnerHTML={{ __html: projectHTML(project) }} />
    </>
  );
}
