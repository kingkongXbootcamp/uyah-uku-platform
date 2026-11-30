import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pages } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug];
  return page ? { title: page.title, description: page.intro } : {};
}

export default async function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  return <>
    <section className="hero-surface py-24 text-white">
      <div className="container-wide">
        <p className="eyebrow text-seafoam">{page.eyebrow}</p>
        <h1 className="display mt-5 max-w-4xl text-6xl md:text-7xl">{page.title}</h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-white/75">{page.intro}</p>
      </div>
    </section>
    <section className="container-wide grid gap-10 py-20 md:grid-cols-[.7fr_1.3fr]">
      <div><SectionHeading eyebrow="Explore" title="Knowledge, stories, and community." description="This section is a starting point for community-reviewed documentation and future editorial features."/></div>
      <div className="grid gap-5">
        {page.sections.map((section, i) => <article key={section.title} className="rounded-2xl border border-ocean-950/10 bg-white p-7">
          <p className="eyebrow text-turquoise">0{i + 1}</p>
          <h2 className="mt-3 font-display text-3xl">{section.title}</h2>
          <p className="mt-3 leading-7 text-ocean-950/65">{section.body}</p>
        </article>)}
      </div>
    </section>
  </>;
}
