import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  Clock3,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

const highlights = [
  {
    title: "Price with confidence",
    body: "AI comp sets refresh daily so you never chase the market down.",
    icon: <BarChart3 className="h-5 w-5" />,
  },
  {
    title: "Faster buyer match",
    body: "Signals the hottest buyers and triggers outreach automatically.",
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    title: "Seller-first experience",
    body: "Text, email, and call touchpoints that respect their time and opt-outs.",
    icon: <ShieldCheck className="h-5 w-5" />,
  },
];

const objections = [
  {
    title: "I already have an agent",
    reply:
      "We work alongside agents. SellSmart AI feeds them fresher buyer intel—no extra cost to you—so you close sooner without switching teams.",
  },
  {
    title: "Not ready to sell",
    reply:
      "No pressure. We’ll send a quarterly equity snapshot and timing map so you know exactly when listing makes sense.",
  },
  {
    title: "AI sounds risky",
    reply: "It’s advisory, not autopilot. You approve every step; the AI just keeps pricing and buyer heat up to date.",
  },
  {
    title: "What does it cost?",
    reply: "It’s bundled with the listing. If it doesn’t improve speed or net proceeds, you don’t pay extra.",
  },
];

const steps = [
  {
    label: "01",
    title: "Pinpoint pricing",
    detail: "Daily AI comps + on-market drift so you launch at the sweet spot, not a guess.",
  },
  {
    label: "02",
    title: "Intent-driven buyers",
    detail: "We surface the hottest buyers and auto-sequence outreach across text, email, and calls.",
  },
  {
    label: "03",
    title: "Frictionless updates",
    detail: "Sellers get clear next steps, showing windows, and doc reminders without endless calls.",
  },
];

const stats = [
  { label: "Avg lift over list", value: "+6.8%" },
  { label: "Days to first offer", value: "7.4" },
  { label: "Seller NPS", value: "92" },
  { label: "Buyer matches", value: "18" },
];

const testimonials = [
  {
    quote:
      "This felt like an App Store-quality experience. I knew my price band and buyers in the first call—no pressure, just clarity.",
    name: "Rachel D., seller in Malibu",
  },
  {
    quote: "The AI updates kept us ahead of price cuts nearby. We launched Thursday and had 3 offers by Sunday.",
    name: "Leon T., Brooklyn brownstone",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden text-white">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute left-12 top-24 h-64 w-64 rounded-full bg-gradient-to-br from-[rgba(92,108,255,0.35)] to-[rgba(124,58,237,0.18)] blur-3xl" />
        <div className="absolute right-12 top-48 h-72 w-72 rounded-full bg-gradient-to-br from-[rgba(124,58,237,0.32)] to-[rgba(15,23,42,0.9)] blur-3xl" />
      </div>

      <header className="section-max mx-auto flex flex-col gap-4 px-6 pb-14 pt-8 lg:px-10">
        <div className="flex items-center justify-between rounded-full border border-white/10 bg-black/30 px-4 py-3 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-brand)]/20 text-[var(--color-brand)]">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold">SellSmart AI</p>
              <p className="text-[11px] uppercase tracking-[0.25em] text-white/60">Seller strategy platform</p>
            </div>
          </div>
          <div className="hidden items-center gap-3 text-sm font-semibold text-white/80 sm:flex">
            <Link href="#pricing" className="rounded-full px-3 py-2 hover:bg-white/5">
              Product
            </Link>
            <Link href="#cta" className="rounded-full px-3 py-2 hover:bg-white/5">
              Demo
            </Link>
            <Link href="#trust" className="rounded-full px-3 py-2 hover:bg-white/5">
              Proof
            </Link>
            <Link
              href="#cta"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition hover:-translate-y-0.5"
            >
              Start free demo
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 backdrop-blur">
          <Sparkles className="h-4 w-4 text-[var(--color-brand)]" />
          <span>Premium seller experience powered by SellSmart AI</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-col gap-6">
            <p className="text-sm uppercase tracking-[0.18em] text-white/70">Sell faster, keep control</p>
            <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Launch your listing with AI that prices right and finds ready buyers.
            </h1>
            <p className="max-w-xl text-lg text-white/80">
              SellSmart AI blends market-grade data, buyer intent signals, and human negotiation to cut days on market and
              protect your net. You stay in charge—our AI keeps you ahead.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="#cta"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-brand)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)] transition hover:bg-[var(--color-brand-strong)]"
              >
                Book a 10-min demo
                <ArrowRight className="h-4 w-4 transition duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/30"
              >
                See how it works
              </Link>
            </div>

            <div className="flex flex-wrap gap-3 text-sm text-white/70">
              <div className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2">
                <Check className="h-4 w-4 text-[var(--color-brand)]" />
                <span>Respectful opt-outs</span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2">
                <Check className="h-4 w-4 text-[var(--color-brand)]" />
                <span>Human-led negotiation</span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2">
                <Check className="h-4 w-4 text-[var(--color-brand)]" />
                <span>Seller-first cadence</span>
              </div>
            </div>
          </div>

          <div className="glass shadow-glow relative overflow-hidden rounded-3xl border border-white/10 p-6">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[rgba(92,108,255,0.26)] blur-3xl" />
            <div className="absolute -left-8 bottom-4 h-32 w-32 rounded-full bg-[rgba(124,58,237,0.24)] blur-3xl" />

            <div className="relative flex flex-col gap-6">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-brand)]/20 text-[var(--color-brand)]">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">List price guidance</p>
                    <p className="text-xl font-semibold">$1.33M target</p>
                  </div>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">Refreshed daily</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-white/60">Days to offer</p>
                  <p className="text-3xl font-semibold">7.4</p>
                  <p className="text-xs text-emerald-300/90">32% faster than market</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-white/60">Buyer matches</p>
                  <p className="text-3xl font-semibold">18</p>
                  <p className="text-xs text-blue-200/90">Intent-ranked</p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-2 text-sm text-white/70">
                  <Clock3 className="h-4 w-4" />
                  Next touch: Today 4:30p (text)
                </div>
                <div className="mt-3 flex items-center gap-3 text-sm">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <p className="text-white/80">Seller notified, agent looped, opt-out honored automatically.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="section-max mx-auto flex flex-col gap-16 px-6 pb-28 lg:px-10">
        <section className="glass shadow-glow flex flex-col gap-6 rounded-3xl border border-white/10 p-6" id="trust">
          <div className="flex flex-wrap items-center gap-3">
            <Star className="h-4 w-4 text-amber-300" />
            <p className="text-sm text-white/70">Loved by modern listing teams</p>
          </div>
          <div className="grid gap-3 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.25em] text-white/50">{stat.label}</p>
                <p className="text-2xl font-semibold">{stat.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="card-grid">
          {highlights.map((item) => (
            <div key={item.title} className="glass rounded-2xl border border-white/10 p-5 shadow-lg shadow-black/20">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[var(--color-brand)]">
                {item.icon}
              </div>
              <p className="text-lg font-semibold">{item.title}</p>
              <p className="mt-2 text-sm text-white/70">{item.body}</p>
            </div>
          ))}
        </section>

        <section id="pricing" className="glass shadow-glow rounded-3xl border border-white/10 p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.2em] text-white/60">How it works</p>
              <h2 className="mt-2 text-3xl font-semibold">AI-guided, human-run listing playbook.</h2>
              <p className="mt-3 text-white/75">
                We combine real-time comps, buyer intent, and seller-friendly communication to move from first touch to strong
                offers without friction. Every step keeps you in control.
              </p>
            </div>
            <Link
              href="#cta"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/30"
            >
              Get my plan
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs font-semibold text-white/50">{step.label}</p>
                <p className="mt-2 text-xl font-semibold">{step.title}</p>
                <p className="mt-2 text-sm text-white/70">{step.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 text-sm text-white/60">
              <ShieldCheck className="h-4 w-4" />
              Objections, handled with respect
            </div>
            <div className="mt-4 space-y-3">
              {objections.map((item) => (
                <details
                  key={item.title}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-4 open:bg-white/8"
                >
                  <summary className="flex cursor-pointer items-center justify-between text-lg font-semibold text-white">
                    {item.title}
                    <ArrowRight className="h-4 w-4 transition duration-200 group-open:rotate-90" />
                  </summary>
                  <p className="mt-2 text-sm text-white/75">{item.reply}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="glass shadow-glow flex flex-col gap-4 rounded-3xl border border-white/10 p-6" id="cta">
            <div className="flex items-center gap-3 text-sm text-white/70">
              <PhoneCall className="h-4 w-4 text-[var(--color-brand)]" />
              <span>Talk with a strategist</span>
            </div>
            <h3 className="text-2xl font-semibold">Claim your seller launch session.</h3>
            <p className="text-sm text-white/70">
              Share how soon you want to list and we’ll show your AI-backed plan: pricing band, buyer matches, and outreach
              cadence.
            </p>
            <form className="flex flex-col gap-3">
              <input
                type="text"
                required
                placeholder="Name"
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[var(--color-brand)] focus:outline-none"
              />
              <input
                type="email"
                required
                placeholder="Email"
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[var(--color-brand)] focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Phone (for text updates)"
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[var(--color-brand)] focus:outline-none"
              />
              <textarea
                placeholder="Timeline or property address"
                rows={3}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[var(--color-brand)] focus:outline-none"
              />

              <button
                type="submit"
                className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-brand)] px-5 py-3 text-sm font-semibold text-[var(--color-ink)] transition hover:bg-[var(--color-brand-strong)]"
              >
                Send my plan
                <ArrowRight className="h-4 w-4 transition duration-200 group-hover:translate-x-1" />
              </button>
              <p className="text-xs text-white/50">We honor DNC and opt-out requests instantly.</p>
            </form>
          </div>
        </section>

        <section className="glass shadow-glow rounded-3xl border border-white/10 p-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.2em] text-white/60">Why sellers stay</p>
              <h3 className="text-3xl font-semibold">Proof in days, not months.</h3>
              <p className="text-white/75">
                Sellers see faster offers and clearer communication. We keep every touchpoint respectful and logged, so you can
                show exactly how SellSmart AI protects their time and price.
              </p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-white/60">Median reply time</p>
                  <p className="text-2xl font-semibold">16m</p>
                  <p className="text-xs text-emerald-300/90">Text + email</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-white/60">Opt-out rate</p>
                  <p className="text-2xl font-semibold">Under 2%</p>
                  <p className="text-xs text-white/70">Respect-first cadence</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 text-sm text-white/75">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/60">
                <ShieldCheck className="h-4 w-4" />
                Seller-first outreach plan
              </div>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 text-[var(--color-brand)]" />
                  <span>Day 1: Text + email with property-specific price band and opt-out link.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 text-[var(--color-brand)]" />
                  <span>Day 2: 2-minute call script focused on timing, not pressure.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 text-[var(--color-brand)]" />
                  <span>Day 4: Proof email with AI-updated comps and buyer interest chart.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 text-[var(--color-brand)]" />
                  <span>Day 5: Close-or-loop call with offer to send a market snapshot only.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          {testimonials.map((t) => (
            <div key={t.name} className="glass rounded-3xl border border-white/10 p-6">
              <p className="text-lg font-semibold leading-relaxed text-white/90">“{t.quote}”</p>
              <p className="mt-3 text-sm text-white/60">{t.name}</p>
            </div>
          ))}
        </section>
      </main>

      <footer className="section-max mx-auto flex flex-col gap-3 px-6 pb-10 text-sm text-white/60 lg:px-10">
        <div className="flex flex-wrap items-center gap-2 text-white/70">
          <ShieldCheck className="h-4 w-4 text-[var(--color-brand)]" />
          <span>Respect DNC • Fast opt-out • Human-led negotiation</span>
        </div>
        <p>SellSmart AI — data-led seller strategy for modern listings.</p>
      </footer>

      <div className="fixed bottom-4 left-1/2 z-40 flex w-[92%] max-w-xl -translate-x-1/2 items-center justify-between rounded-full border border-white/10 bg-black/70 px-4 py-3 text-sm backdrop-blur lg:hidden">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-white/50">Ready to see it live?</p>
          <p className="text-sm font-semibold">Book a 10-min demo</p>
        </div>
        <Link
          href="#cta"
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-slate-900"
        >
          Start
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
