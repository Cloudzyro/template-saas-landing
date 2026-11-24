import Link from "next/link";
import { site, footer } from "@/content/site";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/85 backdrop-blur-md">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-forest focus:px-3 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label={`${site.name} home`}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-lg px-3 py-2 text-sm text-slate transition-colors duration-150 hover:bg-mint hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href={site.cta.href} className="rounded-lg bg-forest px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-forest-3">
          {site.cta.label}
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-forest text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div>
          <Logo className="text-white" />
          <p className="mt-4 max-w-xs text-sm">{site.tagline}. Made for founders, operators and the accountants who keep them honest.</p>
        </div>
        {footer.columns.map((col) => (
          <div key={col.title}>
            <h2 className="text-sm font-medium text-white">{col.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="transition-colors duration-150 hover:text-lime">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs sm:px-8">
          &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
