import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function FeatureCard({ number, title, description, href, tone = "light" }: {
  number: string; title: string; description: string; href: string; tone?: "light" | "dark";
}) {
  return <Link href={href} className={`group flex min-h-64 flex-col justify-between rounded-2xl border p-6 transition hover:-translate-y-1 hover:shadow-xl ${tone === "dark" ? "border-white/15 bg-white/5 text-white" : "border-ocean-950/10 bg-white text-ocean-950"}`}>
    <span className={`eyebrow ${tone === "dark" ? "text-seafoam" : "text-turquoise"}`}>{number}</span>
    <div>
      <h3 className="font-display text-2xl">{title}</h3>
      <p className={`mt-3 text-sm leading-6 ${tone === "dark" ? "text-white/65" : "text-ocean-950/65"}`}>{description}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">Explore <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1"/></span>
    </div>
  </Link>;
}
