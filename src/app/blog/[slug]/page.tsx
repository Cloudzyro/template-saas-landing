import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/content/site";
import { formatDate } from "@/lib";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}/` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, url: `/blog/${slug}/`, publishedTime: post.date, images: ["/og.png"] },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const { default: Body } = await import(`@/content/blog/${slug}.mdx`);

  return (
    <article className="mx-auto max-w-2xl px-5 py-16 sm:px-8 sm:py-24">
      <Link href="/blog/" className="text-sm font-medium text-forest-3 hover:underline">
        All posts
      </Link>
      <h1 className="mt-6 font-display text-4xl font-medium leading-tight tracking-[-0.03em] text-balance sm:text-5xl">{post.title}</h1>
      <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate">
        <span className="font-medium text-ink">{post.author}</span>
        <span aria-hidden="true">/</span>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span aria-hidden="true">/</span>
        {post.readingTime}
      </p>
      <hr className="my-10 border-line" />
      <div className="prose">
        <Body />
      </div>
      <div className="on-dark mt-16 rounded-2xl bg-forest p-8 text-white">
        <h2 className="font-display text-2xl font-medium">See your own forecast</h2>
        <p className="mt-2 text-white/75">Join the waitlist and get an invite to the beta.</p>
        <Link href="/#waitlist" className="mt-6 inline-block rounded-lg bg-lime px-5 py-3 text-sm font-medium text-forest transition-colors duration-150 hover:bg-lime-2">
          Join the waitlist
        </Link>
      </div>
    </article>
  );
}
