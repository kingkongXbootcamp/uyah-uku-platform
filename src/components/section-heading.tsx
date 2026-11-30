export function SectionHeading({ eyebrow, title, description, light = false }: {
  eyebrow: string; title: string; description?: string; light?: boolean;
}) {
  return <div className="max-w-2xl">
    <p className={`eyebrow ${light ? "text-seafoam" : "text-turquoise"}`}>{eyebrow}</p>
    <h2 className={`display mt-3 text-4xl md:text-5xl ${light ? "text-white" : "text-ocean-950"}`}>{title}</h2>
    {description && <p className={`mt-5 max-w-xl text-base leading-7 ${light ? "text-white/70" : "text-ocean-950/65"}`}>{description}</p>}
  </div>;
}
