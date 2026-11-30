import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="wave-line bg-ocean-950 py-14 text-white">
      <div className="container-wide grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl">UYAH-UKU</p>
          <p className="mt-2 text-sm italic text-seafoam">Code, Community & The Sea</p>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">The world measures salt in tons. Uyah-Uku preserves the knowledge of the people behind it.</p>
        </div>
        <div>
          <h2 className="eyebrow text-seafoam">Explore</h2>
          <div className="mt-4 grid gap-2 text-sm text-white/75">
            <Link href="/salt-makers">Meet the Salt Makers</Link><Link href="/salt-atlas">Salt Atlas of Bali</Link><Link href="/stories">Stories from the Coast</Link><Link href="/knowledge">Living Knowledge Archive</Link>
          </div>
        </div>
        <div>
          <h2 className="eyebrow text-seafoam">Connect</h2>
          <div className="mt-4 grid gap-2 text-sm text-white/75">
            <Link href="/support">Research & Partnerships</Link><Link href="/contact">Contact the Project</Link>
          </div>
          <p className="mt-6 text-xs text-white/45">Bali, Indonesia · Independent cultural heritage initiative</p>
        </div>
      </div>
      <div className="container-wide mt-12 border-t border-white/15 pt-5 text-xs text-white/45">© {new Date().getFullYear()} UYAH-UKU. Community knowledge deserves care.</div>
    </footer>
  );
}
