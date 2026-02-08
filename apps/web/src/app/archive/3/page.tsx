import Link from "next/link";

const insights = [
  { title: "Tenant stability", body: "Lease renewals in family units are outperforming annual expectation by 8%." },
  { title: "Capex timing", body: "Delay facade refresh to Q4 to preserve summer liquidity and protect margin." },
  { title: "Rent strategy", body: "Target phased increments by micro-location, not blanket percentage changes." }
];

export default function RouteThreePage() {
  return (
    <main
      className="route-shell bg-[#f3f7ff] text-[#1d2650]"
      style={{
        fontFamily: '"Avenir Next", "Trebuchet MS", sans-serif',
        backgroundImage:
          "radial-gradient(circle at 10% 15%, rgba(255, 151, 122, 0.25), transparent 38%), radial-gradient(circle at 85% 20%, rgba(120, 150, 255, 0.3), transparent 42%), radial-gradient(circle at 55% 90%, rgba(124, 221, 188, 0.2), transparent 38%)"
      }}
    >
      <div className="route-grid">
        <span className="route-tag border-[#4d5fd6] text-[#4d5fd6]">Route /3 Soft Atlas</span>
        <h1 className="mt-4 max-w-3xl text-4xl leading-tight md:text-6xl">Scenario Garden for Long-Horizon Asset Planning</h1>

        <section className="mt-10 grid gap-6 md:grid-cols-[1.3fr_1fr]">
          <article className="rounded-[2rem] border border-[#bdc8ff] bg-white/80 p-7 shadow-aura backdrop-blur">
            <p className="text-sm uppercase tracking-[0.16em] text-[#4d5fd6]">Main Forecast</p>
            <p className="mt-4 text-5xl font-semibold">+£241k</p>
            <p className="mt-2 text-sm text-[#59639a]">Projected annual upside under moderate inflation and conservative refinancing.</p>
            <div className="mt-6 h-3 rounded-full bg-[#e5eaff]">
              <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#6f82ff] to-[#8ce3be]" style={{ animation: "pulse-glow 4s ease-in-out infinite" }} />
            </div>
          </article>

          <article className="rounded-[2rem] border border-[#b7f0d8] bg-white/80 p-7 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.16em] text-[#2e9f78]">Decision Speed</p>
            <p className="mt-4 text-5xl font-semibold">12m</p>
            <p className="mt-2 text-sm text-[#4f7772]">Average time from anomaly detection to approved action plan.</p>
          </article>
        </section>

        <section className="mt-8 grid gap-5 md:grid-cols-3">
          {insights.map((insight) => (
            <article key={insight.title} className="rounded-3xl border border-[#d8ddff] bg-white/85 p-5">
              <h2 className="text-xl">{insight.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#505a8f]">{insight.body}</p>
            </article>
          ))}
        </section>

        <div className="mt-8">
          <Link href="/" className="inline-flex rounded-full border border-[#4d5fd6] px-4 py-2 text-sm text-[#3342a5] hover:bg-[#4d5fd6] hover:text-white">
            Back to hub
          </Link>
        </div>
      </div>
    </main>
  );
}
