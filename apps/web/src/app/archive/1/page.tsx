import Link from "next/link";

const metrics = [
  { label: "Portfolio Value", value: "£12.8M" },
  { label: "Net Yield", value: "6.9%" },
  { label: "Vacancy", value: "4.1%" },
  { label: "Risk Index", value: "Balanced" }
];

export default function RouteOnePage() {
  return (
    <main className="route-shell bg-[#f8f1e6] text-[#2f241f]" style={{ fontFamily: '"Bodoni MT", "Times New Roman", serif' }}>
      <div className="route-grid">
        <header className="grid gap-6 border-b-4 border-[#9a3f2f] pb-8 md:grid-cols-[1.2fr_1fr]">
          <div>
            <span className="route-tag text-[#9a3f2f]">Route /1 Editorial</span>
            <h1 className="mt-4 text-5xl leading-none md:text-7xl">The London Yield Ledger</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5a4a43]">
              A newspaper-inspired control room for managers who want decisive headlines, rapid scenario checks, and sharp daily context.
            </p>
          </div>
          <div className="rounded-xl border-2 border-[#2f241f] bg-[#fff9f1] p-5">
            <p className="text-sm uppercase tracking-[0.12em]">Today&apos;s Signal</p>
            <p className="mt-3 text-3xl">Rental resilience remains strong across Tier-1 postcodes.</p>
          </div>
        </header>

        <section className="mt-8 grid gap-4 md:grid-cols-4">
          {metrics.map((metric) => (
            <article key={metric.label} className="rounded-xl border border-[#2f241f] bg-[#fffaf3] p-4">
              <p className="text-sm uppercase tracking-[0.12em] text-[#7d645a]">{metric.label}</p>
              <p className="mt-3 text-3xl font-semibold">{metric.value}</p>
            </article>
          ))}
        </section>

        <section className="mt-8 overflow-hidden rounded-xl border border-[#2f241f] bg-[#f7ecdb] py-3">
          <div className="flex gap-10 whitespace-nowrap px-4 text-sm uppercase tracking-[0.16em]" style={{ animation: "ticker 16s linear infinite" }}>
            <span>Birmingham occupancy rose +1.3%</span>
            <span>Manchester rent growth at 4.9% YoY</span>
            <span>Leeds maintenance costs cooled 0.7%</span>
            <span>Bristol demand pressure remains elevated</span>
            <span>Birmingham occupancy rose +1.3%</span>
            <span>Manchester rent growth at 4.9% YoY</span>
          </div>
        </section>

        <div className="mt-8">
          <Link href="/" className="inline-flex items-center rounded-full border border-[#2f241f] px-4 py-2 text-sm hover:bg-[#2f241f] hover:text-[#f8f1e6]">
            Back to hub
          </Link>
        </div>
      </div>
    </main>
  );
}
