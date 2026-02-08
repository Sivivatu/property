import Link from "next/link";

import { HeroCtas } from "@/components/landing/hero-ctas";
import { getOptionalAuthState } from "@/lib/auth/clerk";

const TRUSTED_TEAMS = ["Ridgeway Capital", "Harrow Partners", "Westpoint Living", "Foundry Asset Mgmt", "Rooftree Group"];

const FEATURE_STRIPS = [
  {
    title: "Investor CRM, mapped to real holdings",
    body: "Unify people, entities, properties, and deal stages in one graph so every relationship carries portfolio context.",
    stat: "3.1x faster underwriting handoff"
  },
  {
    title: "Pipeline intelligence with live economics",
    body: "Adjust vacancy, debt stress, or refurbishment assumptions and watch downstream yield and risk bands update instantly.",
    stat: "74% fewer manual spreadsheet cycles"
  },
  {
    title: "AI notes with transparent assumptions",
    body: "Generated summaries always show source assumptions and can be edited before they are committed to reports or board packs.",
    stat: "< 4 min from meeting to clean update"
  }
];

const SIGNALS = [
  { title: "Portfolio Value", value: "GBP 12.4M", delta: "+2.8% this month" },
  { title: "Net Yield", value: "6.9%", delta: "Stress-tested at 7.2%" },
  { title: "Occupancy", value: "95.8%", delta: "+1.1 pts QoQ" }
];

export default async function HomePage() {
  const authState = await getOptionalAuthState();

  return (
    <main className="relative overflow-hidden bg-app-shell text-app-ink">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_-10%,rgba(106,185,255,0.25),transparent_38%),radial-gradient(circle_at_80%_-20%,rgba(90,250,201,0.2),transparent_45%),radial-gradient(circle_at_50%_120%,rgba(64,97,177,0.25),transparent_52%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:46px_46px] opacity-35" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-16 pt-8 lg:px-10">
        <header className="flex items-center justify-between rounded-full border border-white/10 bg-[#090e1c]/80 px-5 py-3 backdrop-blur-xl">
          <div>
            <p className="font-display text-lg tracking-[0.04em] text-white">UK Property Pulse</p>
          </div>
          <div className="hidden items-center gap-3 sm:flex">
            <Link href="/archive" className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.12em] text-app-muted transition hover:border-white/40 hover:text-white">
              Archived concepts
            </Link>
            <button className="rounded-full bg-[#c8f9ee] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#061018] transition hover:bg-[#dcfff6]">
              Request access
            </button>
          </div>
        </header>

        <section className="relative mt-10 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div>
            <p className="inline-flex rounded-full border border-[#2c3a68] bg-[#0b1228] px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[#8da7f2]">
              Built for UK investors and asset managers
            </p>
            <h1 className="mt-6 max-w-3xl font-display text-5xl leading-[0.94] text-white sm:text-6xl lg:text-7xl">
              Your property operating system, with the clarity of a premium CRM.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-app-muted sm:text-lg">
              Inspired by modern relationship-first product design, re-shaped for real estate execution. Move from contacts to decisions,
              from assumptions to portfolio actions, without losing context.
            </p>

            <HeroCtas isAuthenticated={authState.isAuthenticated} />

            <div className="mt-12 grid gap-3 text-xs uppercase tracking-[0.16em] text-[#7383b0] sm:grid-cols-2 lg:grid-cols-3">
              {TRUSTED_TEAMS.map((team) => (
                <div key={team} className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  {team}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="floating-panel rounded-[2rem] border border-white/15 bg-[#0d1427]/90 p-5 shadow-[0_40px_120px_-60px_rgba(74,173,255,0.6)] backdrop-blur-xl">
              <div className="rounded-2xl border border-[#223156] bg-[#0a1021] p-4">
                <p className="text-[11px] uppercase tracking-[0.15em] text-[#7990ce]">Live command feed</p>
                <h2 className="mt-3 font-display text-2xl text-white">Portfolio Pulse</h2>
                <div className="mt-4 space-y-3">
                  {SIGNALS.map((signal) => (
                    <article key={signal.title} className="rounded-xl border border-white/10 bg-[#0e1933] p-3">
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#7f97d5]">{signal.title}</p>
                      <p className="mt-1 text-2xl font-semibold text-white">{signal.value}</p>
                      <p className="mt-1 text-xs text-[#95a7d9]">{signal.delta}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#2a3f66] bg-[#0f1a31] p-4">
                  <p className="text-[11px] uppercase tracking-[0.13em] text-[#89f0d2]">Deal board</p>
                  <p className="mt-2 text-sm text-[#c3d2ff]">7 opportunities now exceed hurdle rate after refinancing scenario refresh.</p>
                </div>
                <div className="rounded-2xl border border-[#2a3f66] bg-[#0f1a31] p-4">
                  <p className="text-[11px] uppercase tracking-[0.13em] text-[#89f0d2]">AI summary</p>
                  <p className="mt-2 text-sm text-[#c3d2ff]">Assumptions surfaced and editable before report publishing.</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-8 -left-5 hidden rounded-2xl border border-[#4d7192] bg-[#101a2a]/90 px-4 py-3 text-xs text-[#d5f7ff] shadow-[0_20px_80px_-40px_rgba(130,245,227,0.7)] sm:block">
              Real-time Convex sync · Sub-second state updates
            </div>
          </div>
        </section>

        <section className="mt-20 grid gap-4 lg:grid-cols-3">
          {FEATURE_STRIPS.map((strip, index) => (
            <article
              key={strip.title}
              className="group rounded-3xl border border-white/10 bg-[#0a1020]/85 p-6 transition duration-300 hover:-translate-y-1 hover:border-[#5f8cff]/60 hover:bg-[#111a31]"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <p className="text-xs uppercase tracking-[0.14em] text-[#84f3cf]">Signal {index + 1}</p>
              <h2 className="mt-4 font-display text-2xl text-white">{strip.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9fb0dc]">{strip.body}</p>
              <p className="mt-5 text-xs uppercase tracking-[0.14em] text-[#97e5ff]">{strip.stat}</p>
            </article>
          ))}
        </section>

        <section className="mt-16 rounded-3xl border border-white/10 bg-[#0b1224] px-6 py-8 sm:px-8">
          <p className="text-xs uppercase tracking-[0.14em] text-[#86a2ef]">Dark mode by default</p>
          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="max-w-2xl font-display text-3xl leading-tight text-white sm:text-4xl">
              Built for low-light operations and focus-heavy decision sessions.
            </h2>
            <p className="max-w-md text-sm text-[#9cafdd]">
              Light mode can be introduced later as an optional preference. This release keeps visual hierarchy tuned for dark-first workflows.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
