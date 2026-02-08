import Link from "next/link";

const timeline = [
  "Q2: Rebalance debt exposure in coastal portfolio",
  "Q3: Deploy capex to energy upgrades in BTR assets",
  "Q4: Trigger selective exit where yield compression peaks"
];

export default function RouteFivePage() {
  return (
    <main
      className="route-shell bg-[#0f1c1b] text-[#f2e8cb]"
      style={{
        fontFamily: '"Didot", "Palatino Linotype", serif',
        backgroundImage:
          "radial-gradient(circle at 20% -10%, rgba(181, 152, 86, 0.28), transparent 50%), radial-gradient(circle at 100% 120%, rgba(122, 183, 163, 0.18), transparent 45%)"
      }}
    >
      <div className="route-grid">
        <span className="route-tag border-[#b59856] text-[#d8c28d]">Route /5 Meridian</span>
        <header className="mt-5 grid gap-6 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="text-5xl leading-[0.95] md:text-7xl">Private Capital Atelier</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#d3c6a6]">
              A refined strategic view for teams managing premium assets, where narrative context and downside protection matter as much as return.
            </p>
          </div>
          <div className="rounded-2xl border border-[#b59856] bg-[#152826]/80 p-5">
            <p className="text-xs uppercase tracking-[0.16em] text-[#cfb572]">Signal Confidence</p>
            <p className="mt-4 text-5xl">92%</p>
            <p className="mt-2 text-sm text-[#d6caad]">Consensus across macro trend, tenant profile, and debt model scenarios.</p>
          </div>
        </header>

        <section className="mt-10 rounded-2xl border border-[#8f7a4a] bg-[#12201f]/85 p-6">
          <h2 className="text-2xl">Strategic Timeline</h2>
          <ol className="mt-4 space-y-4">
            {timeline.map((item, index) => (
              <li key={item} className="grid gap-3 md:grid-cols-[48px_1fr]">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#b59856] text-sm">{index + 1}</span>
                <p className="rounded-xl border border-[#3f5d59] bg-[#18302e] px-4 py-3 text-sm text-[#e4d8bc]">{item}</p>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-8">
          <Link href="/" className="inline-flex rounded-full border border-[#b59856] px-4 py-2 text-sm text-[#f2e8cb] hover:bg-[#b59856] hover:text-[#0f1c1b]">
            Back to hub
          </Link>
        </div>
      </div>
    </main>
  );
}
