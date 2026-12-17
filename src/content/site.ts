// All the words on the site live here: change them and the pages follow.
// Blog posts are MDX files in src/content/blog, named after each post's slug below.

export const site = {
  name: "Tallyrise",
  tagline: "Revenue forecasting for small teams",
  // Used for the sitemap, robots.txt and social previews. NEXT_PUBLIC_SITE_URL overrides it.
  url: "https://example.com",
  title: "Tallyrise: revenue forecasting for small teams",
  description:
    "Tallyrise turns your invoices, subscriptions and pipeline into a forecast you can trust, updated every morning. Join the waitlist.",
  email: "hello@tallyrise.example",
  nav: [
    { label: "Features", href: "/#features" },
    { label: "How it works", href: "/#how" },
    { label: "Pricing", href: "/#pricing" },
    { label: "FAQ", href: "/#faq" },
    { label: "Blog", href: "/blog/" },
  ],
  cta: { label: "Join the waitlist", href: "/#waitlist" },
};

export const hero = {
  eyebrow: "In private beta",
  title: "Know next quarter's revenue before it happens",
  body: "Tallyrise connects to your billing, bank and CRM, then builds a forecast that updates itself every morning. No spreadsheets to babysit, no finance degree needed.",
  note: "Free during the beta. No card required.",
};

// Fictional customers. Replace with your own logos (SVG in /public) when you have them.
export const logos = ["Calder Joinery", "Quarrystone", "Mossgate", "Brightwick", "Oriel Labs", "Fennick & Daughters"];

export const features = [
  {
    icon: "pulse",
    title: "A forecast that updates itself",
    body: "Every morning Tallyrise pulls yesterday's invoices, renewals and deals and redraws the next twelve months.",
  },
  {
    icon: "branch",
    title: "Scenarios in seconds",
    body: "What if we hire two people in March? Lose our biggest client? Drag a slider and see the runway change.",
  },
  {
    icon: "shield",
    title: "Read-only by design",
    body: "We only ever ask for read access. Your money and your data stay exactly where they are.",
  },
  {
    icon: "bell",
    title: "Alerts that matter",
    body: "Get a short note when a renewal slips, a big invoice is late, or cash dips below a line you set.",
  },
  {
    icon: "users",
    title: "Built for the whole team",
    body: "Share a live view with your co-founder, accountant or board, with the right level of detail for each.",
  },
  {
    icon: "export",
    title: "Exports your accountant likes",
    body: "One click to a tidy spreadsheet or PDF, with every number traceable back to its source.",
  },
];

export const steps = [
  {
    title: "Connect your tools",
    body: "Link billing, your bank and your CRM in about five minutes. Over 40 integrations, all read-only.",
  },
  {
    title: "Review the first forecast",
    body: "Tallyrise learns your patterns from up to three years of history and shows how it got each number.",
  },
  {
    title: "Plan with confidence",
    body: "Try scenarios, set alerts and share a live view. The forecast keeps itself current from then on.",
  },
];

export const pricing = {
  yearlyDiscountNote: "2 months free",
  plans: [
    {
      name: "Starter",
      monthly: 0,
      yearly: 0,
      blurb: "For founders getting a first clear view",
      features: ["1 workspace", "3 integrations", "12-month forecast", "Weekly email summary"],
      cta: "Join the waitlist",
      featured: false,
    },
    {
      name: "Team",
      monthly: 39,
      yearly: 390,
      blurb: "For small teams who plan together",
      features: ["Unlimited integrations", "24-month forecast", "Unlimited scenarios", "Alerts and shared views", "Priority support"],
      cta: "Join the waitlist",
      featured: true,
    },
    {
      name: "Scale",
      monthly: 99,
      yearly: 990,
      blurb: "For finance leads running several entities",
      features: ["Everything in Team", "Multiple entities and currencies", "Board-ready reports", "Single sign-on", "A named onboarding partner"],
      cta: "Talk to us",
      featured: false,
    },
  ],
};

// Fictional quotes from fictional people.
export const testimonials = [
  {
    quote:
      "We used to spend the first week of every month rebuilding a spreadsheet. Now I open Tallyrise with my coffee and the answer is already there.",
    name: "Rhian Whitfield",
    role: "Co-founder, Quarrystone",
  },
  {
    quote:
      "The scenario slider sold our board. We showed them three hiring plans in one meeting instead of three meetings.",
    name: "Marcus Ellery",
    role: "Managing director, Brightwick",
  },
  {
    quote:
      "I was nervous about connecting our bank. Read-only access and a clear audit trail made it an easy yes.",
    name: "Priya Anand",
    role: "Head of Finance, Oriel Labs",
  },
];

export const faq = [
  {
    q: "When does the beta open?",
    a: "We're inviting teams from the waitlist every week. Most people get access within a month of signing up.",
  },
  {
    q: "Which tools do you connect to?",
    a: "Major billing platforms, accounting software, most UK banks through Open Banking, and the popular CRMs. If yours isn't supported yet, tell us when you join.",
  },
  {
    q: "Is my financial data safe?",
    a: "We only request read-only access, encrypt everything in transit and at rest, and never sell or share your data. You can delete your workspace and every copy of your data at any time.",
  },
  {
    q: "How accurate is the forecast?",
    a: "For beta teams with at least a year of history, the 90-day forecast has landed within 6% of actual revenue on average. Every number links to the data behind it, so you can check our work.",
  },
  {
    q: "Can I cancel any time?",
    a: "Yes. Paid plans are month to month or yearly, and you can downgrade to Starter or cancel from your settings whenever you like.",
  },
];

export const waitlist = {
  title: "Get your first forecast this month",
  body: "Join the waitlist and we'll send your invite as soon as a spot opens. One email, no spam.",
};

export const footer = {
  columns: [
    { title: "Product", links: [{ label: "Features", href: "/#features" }, { label: "Pricing", href: "/#pricing" }, { label: "FAQ", href: "/#faq" }] },
    { title: "Company", links: [{ label: "Blog", href: "/blog/" }, { label: "Contact", href: "mailto:hello@tallyrise.example" }] },
    { title: "Legal", links: [{ label: "Privacy", href: "/#" }, { label: "Terms", href: "/#" }] },
  ],
};

export type Post = { slug: string; title: string; excerpt: string; date: string; author: string; readingTime: string };

export const posts: Post[] = [
  {
    slug: "why-spreadsheet-forecasts-break",
    title: "Why spreadsheet forecasts break (and what to do instead)",
    excerpt: "Most small-team forecasts fail for the same three reasons. None of them is bad maths.",
    date: "2026-10-28",
    author: "Hana Brekke",
    readingTime: "5 min read",
  },
  {
    slug: "runway-in-plain-english",
    title: "Runway, in plain English",
    excerpt: "A friendly guide to the one number every founder should know, and how to keep it honest.",
    date: "2026-09-16",
    author: "Theo Marsh",
    readingTime: "4 min read",
  },
];
