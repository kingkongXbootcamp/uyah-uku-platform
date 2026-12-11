'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/context/language-context';

const platformLinks = [
  { href: '/about', en: 'About', id: 'Tentang' },
  { href: '/salt-makers', en: 'Salt Makers', id: 'Perajin Garam' },
  { href: '/salt-atlas', en: 'Salt Atlas', id: 'Atlas Garam' },
  { href: '/stories', en: 'Stories', id: 'Kisah' },
  { href: '/knowledge', en: 'Knowledge Archive', id: 'Arsip Pengetahuan' },
  { href: '/ocean-journal', en: 'Ocean Journal', id: 'Jurnal Laut' },
  { href: '/voices', en: 'Voices of Salt', id: 'Suara Pesisir' },
  { href: '/preservation-lab', en: 'Preservation Lab', id: 'Lab Pelestarian' },
  { href: '/future-generations', en: 'Future Generations', id: 'Generasi Mendatang' },
  { href: '/support', en: 'Support', id: 'Dukungan' },
  { href: '/contact', en: 'Contact', id: 'Kontak' },
];

export function SiteFooter() {
  const { lang } = useLanguage();
  const isId = lang === 'id';

  return (
    <footer className='border-t border-white/10 bg-ocean-950 text-white'>
      <div className='container-wide py-16'>
        <div className='grid gap-12 lg:grid-cols-[1.1fr_1.4fr_1fr]'>
          {/* Kolom 1: Identitas Platform */}
          <div>
            <div className='flex items-center gap-3'>
              <div className='flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1'>
                <Image src='/images/logo-uyah-uku.webp' alt='Uyah-Uku' width={40} height={40} className='h-full w-full object-contain' />
              </div>
              <span className='font-display text-2xl font-bold tracking-wide text-white'>UYAH-UKU</span>
            </div>
            <p className='mt-4 max-w-sm text-sm leading-7 text-white/70'>
              {isId
                ? 'Kode, Komunitas & Laut — Platform arsip warisan budaya digital dan literasi pesisir untuk merawat tradisi perajin garam laut alami Bali.'
                : "Code, Community & The Sea — Digital cultural heritage and coastal literacy platform preserving Bali's traditional solar sea-salt artisans."}
            </p>
          </div>

          {/* Kolom 2: Navigasi Rute Arsip */}
          <div>
            <p className='eyebrow text-seafoam'>{isId ? 'Jelajahi Arsip' : 'Explore Archive'}</p>
            <ul className='mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-white/75'>
              {platformLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className='transition hover:text-sand'>
                    {isId ? link.id : link.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Kontak & Social Links (Ikon Warna Jreng Menyala) */}
          <div>
            <p className='eyebrow text-seafoam'>{isId ? 'Terhubung & Berkolaborasi' : 'Connect & Collaborate'}</p>
            <p className='mt-4 text-sm leading-6 text-white/70'>
              {isId ? 'Dirancang & dibangun oleh ' : 'Created & engineered by '}
              <strong className='font-semibold text-white'>Metha E Madethen</strong>.
            </p>
            <div className='mt-5 flex flex-wrap items-center gap-3'>
              {/* Gmail — 4 Warna Asli + Glow Merah Menyala */}
              <a
                href='mailto:kingkongxbootcamp@gmail.com'
                aria-label='Email via Gmail'
                className='group inline-flex items-center gap-2.5 rounded-full border border-[#FF5A4E] bg-[#EA4335]/20 py-1.5 pl-2 pr-4 text-xs font-bold text-white shadow-[0_0_16px_rgba(255,90,78,0.5)] transition duration-200 hover:scale-105 hover:bg-[#EA4335]/35 hover:shadow-[0_0_24px_rgba(255,90,78,0.85)]'
              >
                <span className='flex h-7 w-7 items-center justify-center rounded-full bg-white p-1.5 shadow-sm'>
                  <svg className='h-4 w-4' viewBox='0 0 24 24' aria-hidden='true'>
                    <path fill='#4285F4' d='M2 6.5V18a2 2 0 0 0 2 2h2.5v-8.6L2 8V6.5z' />
                    <path fill='#34A853' d='M22 6.5V18a2 2 0 0 1-2 2h-2.5v-8.6L22 8V6.5z' />
                    <path fill='#EA4335' d='M17.5 11.4V6.8L12 10.9 6.5 6.8v4.6L12 15.5l5.5-4.1z' />
                    <path fill='#C5221F' d='M2 6.5c0-1.65 1.88-2.6 3.2-1.6l1.3.98v4.52L2 7V6.5z' />
                    <path fill='#FBBC05' d='M22 6.5c0-1.65-1.88-2.6-3.2-1.6l-1.3.98v4.52L22 7V6.5z' />
                  </svg>
                </span>
                <span>Gmail</span>
              </a>

              {/* LinkedIn — Biru Elektrik + Glow Cyan Menyala */}
              <a
                href='https://www.linkedin.com/in/metha-madethen/'
                target='_blank'
                rel='noopener noreferrer'
                aria-label='LinkedIn Profile'
                className='group inline-flex items-center gap-2.5 rounded-full border border-[#38BDF8] bg-[#0A66C2]/30 py-1.5 pl-2 pr-4 text-xs font-bold text-white shadow-[0_0_16px_rgba(56,189,248,0.5)] transition duration-200 hover:scale-105 hover:bg-[#0A66C2]/50 hover:shadow-[0_0_24px_rgba(56,189,248,0.85)]'
              >
                <span className='flex h-7 w-7 items-center justify-center rounded-full bg-[#0A66C2] text-white shadow-sm'>
                  <svg className='h-4 w-4 fill-current' viewBox='0 0 24 24' aria-hidden='true'>
                    <path d='M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z' />
                  </svg>
                </span>
                <span>LinkedIn</span>
              </a>

              {/* GitHub — Neon Ungu-Magenta Menyala */}
              <a
                href='https://github.com/kingkongXbootcamp/uyah-uku-platform'
                target='_blank'
                rel='noopener noreferrer'
                aria-label='GitHub Repository'
                className='group inline-flex items-center gap-2.5 rounded-full border border-[#E879F9] bg-[#9333EA]/30 py-1.5 pl-2 pr-4 text-xs font-bold text-white shadow-[0_0_16px_rgba(232,121,249,0.5)] transition duration-200 hover:scale-105 hover:bg-[#9333EA]/50 hover:shadow-[0_0_24px_rgba(232,121,249,0.85)]'
              >
                <span className='flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#EC4899] text-white shadow-sm'>
                  <svg className='h-4 w-4 fill-current' viewBox='0 0 24 24' aria-hidden='true'>
                    <path d='M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z' />
                  </svg>
                </span>
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Baris Paling Bawah: Signature kingkongbootcamp-tech.webp */}
      <div className='border-t border-white/10 bg-[#041d32] py-6'>
        <div className='container-wide flex flex-col items-center justify-between gap-4 sm:flex-row'>
          <p className='text-xs text-white/60'>
            &copy; {new Date().getFullYear()} UYAH-UKU &middot; {isId ? 'Inisiatif Warisan Budaya Pesisir Bali' : 'Bali Coastal Cultural Heritage Initiative'}
          </p>
          <a
            href='https://kingkongxbootcamp.github.io/metha-madethen/'
            target='_blank'
            rel='noopener noreferrer'
            className='flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 transition hover:border-white/25 hover:bg-white/10'
          >
            <span className='text-[11px] uppercase tracking-wider text-white/60'>{isId ? 'Dibangun oleh' : 'Built by'}</span>
            <Image src='/images/kingkongbootcamp-tech.webp' alt='Kingkong Bootcamp Tech' width={140} height={36} className='h-7 w-auto object-contain' />
          </a>
        </div>
      </div>
    </footer>
  );
}
