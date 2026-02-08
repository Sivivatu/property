import Link from "next/link";

const lanes = [
  { label: "Acquisition", score: "READY" },
  { label: "Refinance", score: "WATCH" },
  { label: "Disposition", score: "READY" },
  { label: "Cashflow", score: "SURGE" }
];

export default function RouteFourPage() {
  return (
    <main
      className="route-shell bg-[#efe32f] text-[#121212]"
      style={{
        fontFamily: '"Franklin Gothic Medium", "Arial Narrow", sans-serif',
        backgroundImage: "repeating-linear-gradient(45deg, rgba(0, 0, 0, 0.06) 0 8px, rgba(0, 0, 0, 0.01) 8px 16px)"
      }}
    >
      <div className="route-grid">
        <span className="route-tag border-[#121212]">Route /4 Brutalist Ops</span>
        <h1 className="mt-4 max-w-4xl text-5xl uppercase leading-[0.92] md:text-7xl">Portfolio Control Wall</h1>

        <section className="mt-10 grid gap-6 md:grid-cols-2">
          {lanes.map((lane, index) => (
            <article
              key={lane.label}
              className="border-4 border-[#121212] bg-white p-6"
              style={{ transform: `rotate(${index % 2 === 0 ? -1.3 : 1.6}deg)` }}
            >
              <p className="text-sm uppercase tracking-[0.2em]">{lane.label}</p>
              <p className="mt-3 text-6xl font-black">{lane.score}</p>
            </article>
          ))}
        </section>

        <section className="mt-10 border-4 border-[#121212] bg-[#121212] p-6 text-[#efe32f]">
          <h2 className="text-3xl uppercase">No ambiguity, only action.</h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed">
            Designed for decision rooms where speed outranks ornament. Every block is direct, forceful, and anchored to immediate portfolio actions.
          </p>
        </section>

        <div className="mt-8">
          <Link href="/" className="inline-flex rounded-none border-4 border-[#121212] bg-white px-4 py-2 text-sm uppercase hover:bg-[#121212] hover:text-[#efe32f]">
            Back to hub
          </Link>
        </div>
      </div>
    </main>
  );
}
