import Link from "next/link";
export default function NotFound() {
  return <section className="container-wide py-32 text-center"><p className="eyebrow text-turquoise">404 · Page not found</p><h1 className="display mt-4 text-6xl">This story is not here.</h1><Link className="mt-8 inline-block rounded-full bg-ocean-950 px-6 py-3 text-white" href="/">Return home</Link></section>;
}
