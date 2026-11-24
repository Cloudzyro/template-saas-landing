"use client";

import { useState } from "react";
import { pricing } from "@/content/site";
import { Icon } from "./Icon";

export function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <div>
      <div className="flex">
        <div role="group" aria-label="Billing period" className="inline-flex items-center gap-1 rounded-xl bg-white p-1 ring-1 ring-line">
          {[false, true].map((y) => (
            <button
              key={String(y)}
              type="button"
              aria-pressed={yearly === y}
              onClick={() => setYearly(y)}
              className={`rounded-lg px-5 py-2 text-sm font-medium transition-colors duration-150 ${yearly === y ? "bg-forest text-white" : "text-slate hover:text-ink"}`}
            >
              {y ? "Yearly" : "Monthly"}
              {y && <span className={`ml-2 text-xs ${yearly ? "text-lime" : "text-forest-3"}`}>{pricing.yearlyDiscountNote}</span>}
            </button>
          ))}
        </div>
      </div>
      <ul className="mt-12 grid gap-6 lg:grid-cols-3">
        {pricing.plans.map((plan) => {
          const price = yearly ? plan.yearly : plan.monthly;
          return (
            <li
              key={plan.name}
              className={`relative flex flex-col rounded-2xl p-8 ${plan.featured ? "on-dark bg-forest text-white lg:-my-4 lg:py-12" : "bg-white ring-1 ring-line"}`}
            >
              <h3 className="flex items-baseline justify-between gap-4 font-display text-2xl font-medium">
                {plan.name}
                {plan.featured && <span className="font-mono text-xs font-normal text-lime">Most popular</span>}
              </h3>
              <p className={`mt-2 text-sm ${plan.featured ? "text-white/70" : "text-slate"}`}>{plan.blurb}</p>
              <p className="mt-8 flex items-baseline gap-1">
                <span className="font-display text-5xl font-medium tracking-tight tabular-nums">${price}</span>
                <span className={`text-sm ${plan.featured ? "text-white/70" : "text-slate"}`}>{price === 0 ? "forever" : yearly ? "per year" : "per month"}</span>
              </p>
              <ul className="mt-8 flex-1 space-y-3 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Icon name="check" className={`mt-0.5 size-4 shrink-0 ${plan.featured ? "text-lime" : "text-forest-3"}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#waitlist"
                className={`mt-10 rounded-lg px-5 py-3 text-center text-sm font-medium transition-colors duration-150 ${plan.featured ? "bg-lime text-forest hover:bg-lime-2" : "bg-forest text-white hover:bg-forest-3"}`}
              >
                {plan.cta}
              </a>
            </li>
          );
        })}
      </ul>
      <p className="mt-10 text-sm text-slate">Prices in US dollars, plus any sales tax. Free while we&apos;re in beta.</p>
    </div>
  );
}
