'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/salt-makers', label: 'Salt Makers' },
  { href: '/salt-atlas', label: 'Salt Atlas' },
  { href: '/stories', label: 'Stories' },
  { href: '/knowledge', label: 'Knowledge' },
  { href: '/ocean-journal', label: 'Ocean Journal' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className='sticky top-0 z-50 border-b border-white/10 bg-ocean-950/95 text-white backdrop-blur-md'>
      <div className='container-wide flex h-20 items-center justify-between gap-4'>
        {/* Brand Logo Uyah-Uku di Pojok Kiri Atas */}
        <Link href='/' className='flex items-center gap-3 group' onClick={() => setOpen(false)}>
          <div className='relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-white p-1 shadow-sm transition group-hover:scale-105'>
            <Image src='/images/logo-uyah-uku.webp' alt='Logo Uyah-Uku' width={44} height={44} priority className='h-full w-full object-contain' />
          </div>
          <div className='leading-tight'>
            <span className='block font-display text-xl font-bold tracking-wide text-white'>UYAH-UKU</span>
            <span className='block text-[10px] uppercase tracking-[0.2em] text-seafoam'>Code, Community &amp; The Sea</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className='hidden items-center gap-6 lg:flex'>
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={`text-sm font-medium transition ${active ? 'text-sand' : 'text-white/80 hover:text-white'}`}>
                {item.label}
              </Link>
            );
          })}
          <Link href='/support' className='rounded-full bg-sand px-4 py-2 text-xs font-bold uppercase tracking-wider text-ocean-950 transition hover:bg-white'>
            Support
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
                {item.label}
              </Link>
            ))}
            <Link href='/support' onClick={() => setOpen(false)} className='mt-2 inline-flex w-fit rounded-full bg-sand px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-ocean-950'>
              Support Community
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
