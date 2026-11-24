import { site, hero, logos, features, steps, testimonials, faq, waitlist } from "@/content/site";
import { WaitlistForm } from "@/components/WaitlistForm";
import { ProductMock } from "@/components/ProductMock";
import { Pricing } from "@/components/Pricing";
import { Icon } from "@/components/Icon";

function Heading({ eyebrow, title, body, center = true }: { eyebrow: string; title: string; body?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-forest-3">{eyebrow}</p>
      <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-balance sm:text-5xl">{title}</h2>
      {body && <p className="mt-5 text-lg text-slate">{body}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="on-dark relative overflow-hidden bg-forest text-white">
        <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden="true" />
        <div className="absolute -right-40 -top-40 size-[520px] rounded-full bg-lime/20 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-28 pt-16 sm:px-8 sm:pt-20 lg:grid-cols-[1fr_1fr] lg:pb-32">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-lime ring-1 ring-white/15">
              <span className="size-1.5 rounded-full bg-lime" aria-hidden="true" />
              {hero.eyebrow}
            </p>
            <h1 className="mt-6 font-display text-[clamp(2.5rem,5.6vw,3.9rem)] font-bold leading-[1.02] tracking-[-0.04em] text-balance">{hero.title}</h1>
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
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <h2 id="logos-title" className="text-center text-sm text-slate">Trusted by teams who would rather be building</h2>
          <ul className="mt-8 grid grid-cols-2 items-center gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {logos.map((name, i) => (
              <li key={name} className="flex items-center justify-center gap-2 text-slate/80">
                <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="currentColor">
                  {i % 3 === 0 && <circle cx="12" cy="12" r="9" />}
                  {i % 3 === 1 && <path d="M12 2 22 20H2Z" />}
                  {i % 3 === 2 && <rect x="3" y="3" width="18" height="18" rx="5" />}
                </svg>
                <span className={`whitespace-nowrap text-lg tracking-tight ${i % 2 ? "font-display font-bold" : "font-mono text-sm font-medium uppercase"}`}>{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <Heading eyebrow="Features" title="Everything a forecast needs. Nothing it doesn't." body="Tallyrise does the tedious parts automatically, so you can spend your time on the decisions." />
        <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <li key={f.title} className="bg-white p-8 transition hover:bg-mint/60">
              <span className="grid size-11 place-items-center rounded-xl bg-forest text-lime">
                <Icon name={f.icon} />
              </span>
              <h3 className="mt-6 font-display text-xl font-bold tracking-tight">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-slate">{f.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* How it works */}
      <section id="how" className="bg-mint">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <Heading eyebrow="How it works" title="From sign-up to forecast in one afternoon." />
          <ol className="mt-16 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="relative rounded-3xl bg-white p-8 ring-1 ring-line">
                <span className="font-display text-6xl font-bold leading-none text-lime [-webkit-text-stroke:1.5px_#0c2a22]">{i + 1}</span>
                <h3 className="mt-6 font-display text-xl font-bold tracking-tight">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-slate">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <Heading eyebrow="Pricing" title="Simple pricing that grows with you." body="Start free. Upgrade when the forecast becomes part of how you run the business." />
        <div className="mt-12">
          <Pricing />
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <Heading eyebrow="Customers" title="Teams sleep better with Tallyrise." />
          <ul className="mt-16 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <li key={t.name}>
                <figure className={`flex h-full flex-col justify-between rounded-3xl p-8 ${i === 1 ? "bg-lime" : "bg-cream ring-1 ring-line"}`}>
                  <blockquote className="font-display text-xl font-medium leading-snug tracking-tight">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-8 flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-forest text-sm font-semibold text-lime" aria-hidden="true">
                      {t.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                    <span className="text-sm">
                      <span className="block font-semibold">{t.name}</span>
                      <span className={i === 1 ? "text-forest-2" : "text-slate"}>{t.role}</span>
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
          <Heading eyebrow="FAQ" title="Questions, answered." center={false} />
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
            <details key={item.q} className="group py-2">
              <summary className="flex cursor-pointer items-center justify-between gap-6 rounded-lg py-4 text-lg font-semibold">
                {item.q}
                <span className="faq-icon grid size-8 shrink-0 place-items-center rounded-full bg-mint text-forest transition-transform" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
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
        <div className="on-dark relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-forest px-6 py-16 text-white sm:px-16 sm:py-20">
          <div className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent)]" aria-hidden="true" />
          <div className="relative max-w-xl">
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] sm:text-5xl">{waitlist.title}</h2>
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
