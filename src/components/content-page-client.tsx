'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/section-heading';
import { ContactForm } from '@/components/contact-form';
import { useLanguage } from '@/context/language-context';
import { PAGES_ID } from '@/lib/translations-id';

export type SectionItem = {
  title: string;
  body: string;
  image?: string;
  caption?: string;
};

export type PageData = {
  eyebrow: string;
  title: string;
  intro: string;
  heroImage?: string;
  heroCaption?: string;
  sections: SectionItem[];
};

export function ContentPageClient({ slug, page }: { slug: string; page: PageData }) {
  const { lang } = useLanguage();
  const isId = lang === 'id';
  const idPage = isId ? PAGES_ID[slug] : undefined;

  const eyebrow = idPage?.eyebrow ?? page.eyebrow;
  const title = idPage?.title ?? page.title;
  const intro = idPage?.intro ?? page.intro;
  const heroCaption = idPage?.heroCaption ?? page.heroCaption;

  return (
    <>
      <section className='hero-surface py-24 text-white'>
        <div className='container-wide'>
          <p className='eyebrow text-seafoam'>{eyebrow}</p>
          <h1 className='display mt-5 max-w-4xl text-6xl md:text-7xl'>{title}</h1>
          <p className='mt-8 max-w-2xl text-lg leading-8 text-white/75'>{intro}</p>

          {page.heroImage && (
            <figure className='mt-10 max-w-3xl overflow-hidden rounded-2xl border border-white/20 bg-ocean-950/60 shadow-xl'>
              <Image src={page.heroImage} alt={heroCaption || title} width={1200} height={720} className='h-auto w-full object-cover' />
              {heroCaption && <figcaption className='px-5 py-3 text-xs text-white/75'>{heroCaption}</figcaption>}
            </figure>
          )}
        </div>
      </section>

      <section className='container-wide grid gap-10 py-20 md:grid-cols-[.7fr_1.3fr]'>
        <div>
          <SectionHeading
            eyebrow={isId ? 'Arsip Pesisir Hidup' : 'Living Coastal Archive'}
            title={isId ? 'Pengetahuan, kisah, dan komunitas.' : 'Knowledge, stories, and community.'}
            description={
              isId
                ? 'Dokumentasi berbasis komunitas yang menghubungkan warisan garam laut tradisional Bali dengan literasi laut dan penghidupan berkelanjutan.'
                : 'Community-centered documentation connecting Balinese artisanal sea-salt heritage with ocean literacy and sustainable livelihoods.'
            }
          />
          <Link href='/' className='mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-turquoise transition hover:text-ocean-950'>
            {isId ? 'Kembali ke Beranda' : 'Back to Overview'} <ArrowRight size={14} />
          </Link>
        </div>

        <div className='grid gap-5'>
          {slug === 'contact' && <ContactForm />}

          {page.sections.map((section, i) => {
            const idSection = idPage?.sections?.[i];
            const secTitle = idSection?.title ?? section.title;
            const secBody = idSection?.body ?? section.body;
            const secCaption = idSection?.caption ?? section.caption;

            return (
              <article key={section.title} className='rounded-2xl border border-ocean-950/10 bg-white p-7'>
                <p className='eyebrow text-turquoise'>0{i + 1}</p>
                <h2 className='mt-3 font-display text-3xl'>{secTitle}</h2>
                <p className='mt-3 leading-7 text-ocean-950/65'>{secBody}</p>

                {section.image && (
                  <figure className='mt-5 overflow-hidden rounded-xl border border-ocean-950/10 bg-paper'>
                    <Image src={section.image} alt={secCaption || secTitle} width={960} height={540} className='h-auto w-full object-cover' />
                    {secCaption && <figcaption className='px-4 py-2.5 text-xs text-ocean-950/60'>{secCaption}</figcaption>}
                  </figure>
                )}
              </article>
            );
          })}

          {slug === 'support' && (
            <div className='rounded-2xl bg-[#D9F0F7] p-7 text-ocean-950'>
              <p className='eyebrow text-ocean-800'>{isId ? 'Terlibat Bersama' : 'Get Involved'}</p>
              <h2 className='mt-2 font-display text-2xl'>{isId ? 'Siap berkolaborasi dengan Uyah-Uku?' : 'Ready to collaborate with Uyah-Uku?'}</h2>
              <p className='mt-2 text-sm leading-6 text-ocean-950/75'>
                {isId
                  ? 'Hubungi kami secara langsung untuk pertukaran residensi, riset kelautan, atau kemitraan dokumentasi komunitas.'
                  : 'Reach out directly for residency exchanges, marine research, or community documentation partnerships.'}
              </p>
              <Link
                href='/contact'
                className='mt-5 inline-flex items-center gap-2 rounded-full bg-ocean-950 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-ocean-800'
              >
                {isId ? 'Buka Formulir Kontak' : 'Open Contact Form'} <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
