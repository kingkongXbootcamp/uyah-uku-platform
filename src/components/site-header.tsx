"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Waves } from "lucide-react";

const links = [
  ["About", "/about"], ["Salt Makers", "/salt-makers"], ["Salt Atlas", "/salt-atlas"],
  ["Stories", "/stories"], ["Knowledge", "/knowledge"], ["Ocean Journal", "/ocean-journal"],
  ["Voices", "/voices"], ["Preservation Lab", "/preservation-lab"],
  ["Future Generations", "/future-generations"], ["Support", "/support"], ["Contact", "/contact"]
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ocean-950 text-white">
      <div className="container-wide flex min-h-[76px] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Uyah-Uku home">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-seafoam/60 text-seafoam"><Waves size={22}/></span>
          <span>
            <span className="block font-display text-2xl leading-none tracking-wide">UYAH-UKU</span>
            <span className="mt-1 block text-[10px] italic tracking-wider text-seafoam">Code, Community & The Sea</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-4 xl:flex" aria-label="Main navigation">
          {links.map(([label, href]) => <Link key={href} className="text-xs text-white/80 transition hover:text-seafoam" href={href}>{label}</Link>)}
        </nav>
        <button className="rounded-lg border border-white/25 p-2 xl:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X size={20}/> : <Menu size={20}/>}
        </button>
      </div>
      {open && <nav className="grid gap-1 border-t border-white/10 bg-ocean-950 px-5 py-4 xl:hidden" aria-label="Mobile navigation">
        {links.map(([label, href]) => <Link onClick={() => setOpen(false)} key={href} className="rounded px-3 py-2 text-sm hover:bg-white/10" href={href}>{label}</Link>)}
      </nav>}
    </header>
  );
}
