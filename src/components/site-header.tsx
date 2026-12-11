'use client';

import { useLanguage } from '@/context/language-context';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/about', en: 'About', id: 'Tentang' },
  { href: '/salt-makers', en: 'Salt Makers', id: 'Perajin Garam' },
  { href: '/salt-atlas', en: 'Salt Atlas', id: 'Atlas Garam' },
  { href: '/stories', en: 'Stories', id: 'Kisah' },
  { href: '/knowledge', en: 'Knowledge', id: 'Pengetahuan' },
  { href: '/ocean-journal', en: 'Ocean Journal', id: 'Jurnal Laut' },
  { href: '/contact', en: 'Contact', id: 'Kontak' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();

  return (
    <header className='sticky top-0 z-50 border-b border-white/10 bg-ocean-950/95 text-white backdrop-blur-md'>
      <div className='container-wide flex h-20 items-center justify-between gap-4'>
        {/* Brand Logo Uyah-Uku + Tombol EN | ID */}
        <div className='flex items-center gap-3 sm:gap-4'>
          <Link href='/' className='flex items-center gap-3 group' onClick={() => setOpen(false)}>
            <div className='relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-white p-1 shadow-sm transition group-hover:scale-105'>
              <Image src='/images/logo-uyah-uku.webp' alt='Logo Uyah-Uku' width={44} height={44} priority className='h-full w-full object-contain' />
            </div>
            <div className='leading-tight'>
              <span className='block font-display text-xl font-bold tracking-wide text-white'>UYAH-UKU</span>
              <span className='hidden text-[10px] uppercase tracking-[0.2em] text-seafoam sm:block'>Code, Community &amp; The Sea</span>
            </div>
          </Link>

          {/* Language Switcher EN | ID (di luar Link agar klik tidak memicu pindah halaman) */}
          <div className='inline-flex items-center rounded-full border border-white/20 bg-white/10 p-0.5 text-xs font-semibold backdrop-blur' role='group' aria-label='Language switcher'>
            <button
              type='button'
              onClick={() => setLang('en')}
              className={`rounded-full px-2.5 py-1 transition ${lang === 'en' ? 'bg-sand text-ocean-950 font-bold' : 'text-white/75 hover:text-white'}`}
            >
              EN
            </button>
            <button
              type='button'
              onClick={() => setLang('id')}
              className={`rounded-full px-2.5 py-1 transition ${lang === 'id' ? 'bg-sand text-ocean-950 font-bold' : 'text-white/75 hover:text-white'}`}
            >
              ID
            </button>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className='hidden items-center gap-6 lg:flex'>
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={`text-sm font-medium transition ${active ? 'text-sand' : 'text-white/80 hover:text-white'}`}>
                {lang === 'id' ? item.id : item.en}
              </Link>
            );
          })}
          <Link href='/support' className='rounded-full bg-sand px-4 py-2 text-xs font-bold uppercase tracking-wider text-ocean-950 transition hover:bg-white'>
            {lang === 'id' ? 'Dukungan' : 'Support'}
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type='button'
          onClick={() => setOpen((prev) => !prev)}
          aria-label='Toggle navigation menu'
          className='inline-flex items-center justify-center rounded-lg border border-white/20 p-2 text-white hover:bg-white/10 lg:hidden'
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {open && (
        <div className='border-t border-white/10 bg-ocean-950 px-6 py-5 lg:hidden'>
          <nav className='flex flex-col gap-3'>
            {navLinks.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={`py-1.5 text-sm font-medium ${pathname === item.href ? 'text-sand' : 'text-white/85 hover:text-white'}`}>
                {lang === 'id' ? item.id : item.en}
              </Link>
            ))}
            <Link href='/support' onClick={() => setOpen(false)} className='mt-2 inline-flex w-fit rounded-full bg-sand px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-ocean-950'>
              {lang === 'id' ? 'Dukung Komunitas' : 'Support Community'}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
