import { site, hero, logos, features, steps, testimonials, faq, waitlist } from "@/content/site";
import { WaitlistForm } from "@/components/WaitlistForm";
import { ProductMock } from "@/components/ProductMock";
import { Pricing } from "@/components/Pricing";
import { Icon } from "@/components/Icon";

function Heading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,26rem)] lg:items-end lg:gap-16">
      <div>
        <p className="font-mono text-xs text-forest-3">{eyebrow}</p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl font-medium tracking-[-0.03em] text-balance sm:text-5xl">{title}</h2>
      </div>
      {body && <p className="text-lg text-slate">{body}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="on-dark bg-forest text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 sm:pt-20 lg:grid-cols-[1fr_1.1fr] lg:pb-28">
          <div>
            <p className="font-mono text-xs text-lime/80">{hero.eyebrow}</p>
            <h1 className="mt-5 font-display text-[clamp(2.5rem,5.6vw,3.9rem)] font-medium leading-[1.04] tracking-[-0.035em] text-balance">{hero.title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{hero.body}</p>
            <div className="mt-9">
              <WaitlistForm email={site.email} dark source="hero" />
              <p className="text-sm text-white/60">{hero.note}</p>
            </div>
          </div>
          <ProductMock />
        </div>
      </section>

      {/* Logos */}
      <section aria-labelledby="logos-title" className="border-b border-line bg-cream">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 lg:flex-row lg:items-center lg:gap-12">
          <h2 id="logos-title" className="shrink-0 text-sm text-slate">Teams in the private beta</h2>
          <ul className="grid flex-1 grid-cols-2 items-center gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
            {logos.map((name, i) => (
              <li key={name} className="flex items-center gap-2 text-slate">
                <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true" fill="currentColor">
                  {i % 3 === 0 && <circle cx="12" cy="12" r="9" />}
                  {i % 3 === 1 && <path d="M12 2 22 20H2Z" />}
                  {i % 3 === 2 && <rect x="3" y="3" width="18" height="18" rx="5" />}
                </svg>
                <span className="whitespace-nowrap font-display text-base font-medium tracking-tight">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <Heading eyebrow="Features" title="Twelve months ahead, redrawn every morning" body="Tallyrise does the tedious parts automatically, so you can spend your time on the decisions." />
        <ul className="mt-16 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <li key={f.title} className="border-t border-line pt-6">
              <h3 className="flex items-center gap-3 font-display text-xl font-medium tracking-tight">
                <Icon name={f.icon} className="size-[18px] shrink-0 text-forest-3" />
                {f.title}
              </h3>
              <p className="mt-3 leading-relaxed text-slate">{f.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* How it works */}
      <section id="how" className="bg-mint">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <Heading eyebrow="How it works" title="From sign-up to forecast in one afternoon" />
          <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((s, i) => (
              <li key={s.title}>
                <div className="flex items-center gap-3" aria-hidden="true">
                  <span className="font-mono text-xs text-forest-3 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`h-px flex-1 ${i === 0 ? "bg-forest" : "border-t border-dashed border-forest-3/60"}`} />
                </div>
                <h3 className="mt-5 font-display text-xl font-medium tracking-tight">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-slate">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <Heading eyebrow="Pricing" title="Free to start, $39 a month for teams" body="Start free. Upgrade when the forecast becomes part of how you run the business." />
        <div className="mt-12">
          <Pricing />
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <Heading eyebrow="Customers" title="What beta teams tell us" />
          <ul className="mt-16 grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:grid-rows-2">
            {testimonials.map((t, i) => (
              <li key={t.name} className={i === 0 ? "lg:row-span-2" : ""}>
                <figure className="flex h-full flex-col justify-between rounded-2xl bg-cream p-8 ring-1 ring-line">
                  <blockquote className={`font-display font-medium tracking-tight ${i === 0 ? "text-2xl leading-snug sm:text-3xl" : "text-lg leading-snug"}`}>&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-8 flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-forest text-sm font-medium text-lime" aria-hidden="true">
                      {t.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                    <span className="text-sm">
                      <span className="block font-medium">{t.name}</span>
                      <span className="text-slate">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="font-mono text-xs text-forest-3">FAQ</p>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-[-0.03em] sm:text-5xl">Common questions</h2>
          <p className="mt-5 text-slate">
            Something else on your mind? Email{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-forest-3 underline underline-offset-2">
              {site.email}
            </a>
            .
          </p>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {faq.map((item) => (
            <details key={item.q} className="group py-1">
              <summary className="flex cursor-pointer items-center justify-between gap-6 rounded-lg py-4 text-lg font-medium">
                {item.q}
                <span className="faq-icon grid size-8 shrink-0 place-items-center text-slate transition-transform duration-200" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p className="pb-5 pr-12 leading-relaxed text-slate">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Waitlist */}
      <section id="waitlist" className="px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="on-dark mx-auto max-w-6xl rounded-2xl bg-forest px-6 py-16 text-white sm:px-16 sm:py-20">
          <div className="max-w-xl">
            <h2 className="font-display text-4xl font-medium tracking-[-0.03em] sm:text-5xl">{waitlist.title}</h2>
            <p className="mt-5 text-lg text-white/75">{waitlist.body}</p>
            <div className="mt-8">
              <WaitlistForm email={site.email} dark source="footer" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
