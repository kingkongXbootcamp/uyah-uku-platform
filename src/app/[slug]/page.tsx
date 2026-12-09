import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { pages } from '@/lib/content';
import { SectionHeading } from '@/components/section-heading';
import { ContactForm } from '@/components/contact-form';

type SectionItem = {
  title: string;
  body: string;
  image?: string;
  caption?: string;
};

type PageData = {
  eyebrow: string;
  title: string;
  intro: string;
  heroImage?: string;
  heroCaption?: string;
  sections: SectionItem[];
};

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug] as PageData | undefined;
  return page ? { title: page.title, description: page.intro } : {};
}

export default async function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug] as PageData | undefined;
  if (!page) notFound();

  return (
    <>
      <section className='hero-surface py-24 text-white'>
        <div className='container-wide'>
          <p className='eyebrow text-seafoam'>{page.eyebrow}</p>
          <h1 className='display mt-5 max-w-4xl text-6xl md:text-7xl'>{page.title}</h1>
          <p className='mt-8 max-w-2xl text-lg leading-8 text-white/75'>{page.intro}</p>

          {page.heroImage && (
            <figure className='mt-10 max-w-3xl overflow-hidden rounded-2xl border border-white/20 bg-ocean-950/60 shadow-xl'>
              <Image src={page.heroImage} alt={page.heroCaption || page.title} width={1200} height={720} className='h-auto w-full object-cover' />
              {page.heroCaption && <figcaption className='px-5 py-3 text-xs text-white/75'>{page.heroCaption}</figcaption>}
            </figure>
          )}
        </div>
      </section>

      <section className='container-wide grid gap-10 py-20 md:grid-cols-[.7fr_1.3fr]'>
        <div>
          <SectionHeading
            eyebrow='Living Coastal Archive'
            title='Knowledge, stories, and community.'
            description='Community-centered documentation connecting Balinese artisanal sea-salt heritage with ocean literacy and sustainable livelihoods.'
          />
          <Link href='/' className='mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-turquoise transition hover:text-ocean-950'>
            Back to Overview <ArrowRight size={14} />
          </Link>
        </div>

        <div className='grid gap-5'>
          {slug === 'contact' && <ContactForm />}

          {page.sections.map((section, i) => (
            <article key={section.title} className='rounded-2xl border border-ocean-950/10 bg-white p-7'>
              <p className='eyebrow text-turquoise'>0{i + 1}</p>
              <h2 className='mt-3 font-display text-3xl'>{section.title}</h2>
              <p className='mt-3 leading-7 text-ocean-950/65'>{section.body}</p>

              {section.image && (
                <figure className='mt-5 overflow-hidden rounded-xl border border-ocean-950/10 bg-paper'>
                  <Image src={section.image} alt={section.caption || section.title} width={960} height={540} className='h-auto w-full object-cover' />
                  {section.caption && <figcaption className='px-4 py-2.5 text-xs text-ocean-950/60'>{section.caption}</figcaption>}
                </figure>
              )}
            </article>
          ))}

          {slug === 'support' && (
            <div className='rounded-2xl bg-[#D9F0F7] p-7 text-ocean-950'>
              <p className='eyebrow text-ocean-800'>Get Involved</p>
              <h2 className='mt-2 font-display text-2xl'>Ready to collaborate with Uyah-Uku?</h2>
              <p className='mt-2 text-sm leading-6 text-ocean-950/75'>Reach out directly for residency exchanges, marine research, or community documentation partnerships.</p>
              <Link
                href='/contact'
                className='mt-5 inline-flex items-center gap-2 rounded-full bg-ocean-950 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-ocean-800'
              >
                Open Contact Form <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
