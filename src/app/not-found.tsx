import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-32 text-center sm:px-8">
      <p className="font-mono text-sm text-forest-3">404</p>
      <h1 className="mt-4 font-display text-5xl font-bold tracking-tight">We couldn&apos;t find that page.</h1>
      <p className="mt-4 text-slate">It may have moved, or the link is out of date.</p>
      <Link href="/" className="mt-8 inline-block rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white">Back to the home page</Link>
    </section>
  );
}
