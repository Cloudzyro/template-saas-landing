import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/content/site";
import { formatDate } from "@/lib";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on forecasting, cash and running a small company with clear numbers.",
  alternates: { canonical: "/blog/" },
};

export default function Blog() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-20 sm:px-8 sm:py-28">
      <p className="font-mono text-xs text-forest-3">Blog</p>
      <h1 className="mt-4 font-display text-5xl font-medium tracking-[-0.03em]">Notes on clear numbers</h1>
      <p className="mt-5 text-lg text-slate">Forecasting, cash and running a small company without a finance team.</p>
      <ul className="mt-14 grid gap-6">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/blog/${p.slug}/`} className="group block rounded-2xl bg-white p-8 ring-1 ring-line transition-shadow duration-150 hover:ring-forest-3">
              <p className="text-sm text-slate">
                <time dateTime={p.date}>{formatDate(p.date)}</time> <span aria-hidden="true">/</span> {p.readingTime}
              </p>
              <h2 className="mt-3 font-display text-2xl font-medium tracking-tight transition-colors duration-150 group-hover:text-forest-3">{p.title}</h2>
              <p className="mt-2 text-slate">{p.excerpt}</p>
              <p className="mt-5 text-sm font-medium text-forest-3">Read the post</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
