import Link from "next/link";

const tiles = [
  ["Capital Heat", "83/100"],
  ["Debt Stress", "Controlled"],
  ["Liquidity Window", "17 days"],
  ["Acquisition Fit", "Strong"]
] as const;

export default function RouteTwoPage() {
  return (
    <main
      className="route-shell overflow-hidden bg-[#090d15] text-[#d7ffe0]"
      style={{
        fontFamily: '"IBM Plex Mono", "Courier New", monospace',
        backgroundImage: "radial-gradient(circle at 15% 10%, rgba(65, 255, 177, 0.24), transparent 45%), radial-gradient(circle at 90% 0%, rgba(0, 190, 255, 0.2), transparent 40%)"
      }}
    >
      <div className="route-grid relative">
        <span className="route-tag border-[#46f5be] text-[#46f5be]">Route /2 Neon Grid</span>
        <h1 className="mt-5 max-w-4xl text-4xl leading-tight text-[#effff4] md:text-6xl">Signal Deck: Real-time Asset Pressure and Opportunity</h1>

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          {tiles.map(([label, value], index) => (
            <article
              key={label}
              className="rounded-2xl border border-[#2a7c5d] bg-[#0f1828]/90 p-6"
              style={{ animation: "drift 4s ease-in-out infinite", animationDelay: `${index * 0.3}s` }}
            >
              <p className="text-xs uppercase tracking-[0.17em] text-[#77ffc9]">{label}</p>
              <p className="mt-4 text-4xl font-semibold text-[#f0fff7]">{value}</p>
            </article>
          ))}
        </section>

        <section className="mt-8 grid gap-6 rounded-2xl border border-[#2a7c5d] bg-[#0b1524]/95 p-6 md:grid-cols-[1fr_1.4fr]">
          <p className="text-sm leading-relaxed text-[#b9d9c7]">
            This concept prioritizes high-contrast visibility under pressure. Critical metrics float to the surface while trend noise falls into peripheral space.
          </p>
          <div className="grid gap-2 text-sm text-[#d8fff0]">
            <p className="rounded-md border border-[#2f8f6b] bg-[#0e2231] p-3">Northwest cluster: underpriced refurb opportunities detected.</p>
            <p className="rounded-md border border-[#2f8f6b] bg-[#0e2231] p-3">Stress-tested at 7.2% rate, DSCR remains above threshold.</p>
            <p className="rounded-md border border-[#2f8f6b] bg-[#0e2231] p-3">Portfolio volatility reduced after tenancy profile balancing.</p>
          </div>
        </section>

        <div className="mt-8">
          <Link href="/" className="inline-flex rounded-full border border-[#46f5be] px-4 py-2 text-sm text-[#c8ffe6] hover:bg-[#46f5be] hover:text-[#06100b]">
            Back to hub
          </Link>
        </div>
      </div>
    </main>
  );
}
