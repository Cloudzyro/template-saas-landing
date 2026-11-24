// A product screenshot drawn in HTML, CSS and SVG, so there are no images to replace.
export function ProductMock() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return (
    <div className="relative" role="img" aria-label="The Tallyrise dashboard, showing a revenue forecast chart that rises through the year, with runway and scenario cards">
      <div className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_48px_rgba(0,0,0,0.28)] ring-1 ring-black/5" aria-hidden="true">
        <div className="flex items-center gap-2 border-b border-line bg-cream px-4 py-3">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="ml-3 rounded-md bg-white px-3 py-1 font-mono text-[10px] text-slate ring-1 ring-line">app.tallyrise.example/forecast</span>
        </div>
        <div className="grid grid-cols-[120px_1fr] max-sm:grid-cols-1">
          <div className="space-y-1 border-r border-line bg-cream/60 p-3 text-[11px] text-slate max-sm:hidden">
            {["Forecast", "Scenarios", "Cash", "Customers", "Alerts", "Reports"].map((item, i) => (
              <div key={item} className={`rounded-md px-2 py-1.5 ${i === 0 ? "bg-forest font-medium text-white" : ""}`}>{item}</div>
            ))}
          </div>
          <div className="p-4 sm:p-5">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-[11px] text-slate">Forecast revenue, next 12 months</p>
                <p className="font-display text-2xl font-medium text-ink tabular-nums">$1,284,600</p>
              </div>
              <span className="text-[11px] font-medium text-forest-3 tabular-nums">+18.4% vs last year</span>
            </div>
            <svg viewBox="0 0 480 170" className="mt-4 w-full">
              <defs>
                <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#c8f051" stopOpacity="0.55" />
                  <stop offset="1" stopColor="#c8f051" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[30, 70, 110, 150].map((y) => (
                <line key={y} x1="0" x2="480" y1={y} y2={y} stroke="#e7ede6" />
              ))}
              <path d="M0 140 L40 132 L80 136 L120 118 L160 112 L200 104 L240 96 L280 82 L320 74 L360 58 L400 50 L440 36 L480 28 L480 170 L0 170 Z" fill="url(#area)" />
              <path className="draw" d="M0 140 L40 132 L80 136 L120 118 L160 112 L200 104 L240 96" fill="none" stroke="#0c2a22" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M240 96 L280 82 L320 74 L360 58 L400 50 L440 36 L480 28" fill="none" stroke="#3f7d1a" strokeWidth="2.5" strokeDasharray="6 5" />
              <line x1="240" x2="240" y1="10" y2="160" stroke="#0c2a22" strokeDasharray="2 4" />
              <circle cx="240" cy="96" r="5" fill="#0c2a22" stroke="#fff" strokeWidth="2" />
              <rect x="210" y="0" width="60" height="20" rx="4" fill="#0c2a22" />
              <text x="240" y="14" textAnchor="middle" fontSize="10" fill="#fff">Today</text>
            </svg>
            <div className="mt-1 flex justify-between font-mono text-[9px] text-slate">
              {months.map((m, i) => (
                <span key={m} className={i % 2 ? "max-sm:hidden" : ""}>{m}</span>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-[11px]">
              {[
                ["Runway", "26 mo"],
                ["Net retention", "112%"],
                ["Cash in 90 days", "$318k"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg bg-cream p-2.5 ring-1 ring-line">
                  <p className="text-slate">{k}</p>
                  <p className="mt-0.5 font-display text-base font-medium text-ink tabular-nums">{v}</p>
                </div>
              ))}
            </div>
            <ul className="mt-4 divide-y divide-line border-t border-line text-[11px]">
              <li className="flex items-center justify-between gap-3 py-2.5">
                <span className="flex items-center gap-2 text-ink">
                  <span className="size-1.5 rounded-full bg-[#3f7d1a]" />
                  Invoice #1042 paid, forecast updated
                </span>
                <span className="font-mono text-slate">6:02 AM</span>
              </li>
              <li className="flex items-center justify-between gap-3 py-2.5 max-sm:hidden">
                <span className="text-slate">Scenario: hire 2 in March</span>
                <span className="text-ink tabular-nums">Runway 26 to 21 mo</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
