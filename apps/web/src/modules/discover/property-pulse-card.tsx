import type { PropertyPulseSnapshot } from "@/lib/types";

type PropertyPulseCardProps = {
  title: string;
  snapshot: PropertyPulseSnapshot;
};

const toGBP = (value: number) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0
  }).format(value);

export function PropertyPulseCard({ title, snapshot }: PropertyPulseCardProps) {
  return (
    <section aria-label="Property pulse card" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-aura">
      <header className="mb-5">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Live Summary</p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-900">{title}</h2>
      </header>

      <dl className="grid grid-cols-2 gap-4 text-sm text-slate-600 sm:grid-cols-4">
        <div>
          <dt>Total Value</dt>
          <dd className="mt-1 text-lg font-semibold text-slate-900">{toGBP(snapshot.totalValuePounds)}</dd>
        </div>
        <div>
          <dt>Net Yield</dt>
          <dd className="mt-1 text-lg font-semibold text-slate-900">{snapshot.netYieldPercent.toFixed(1)}%</dd>
        </div>
        <div>
          <dt>Occupancy</dt>
          <dd className="mt-1 text-lg font-semibold text-slate-900">{snapshot.occupancyPercent.toFixed(1)}%</dd>
        </div>
        <div>
          <dt>Cashflow</dt>
          <dd className="mt-1 text-lg font-semibold text-slate-900">{toGBP(snapshot.monthlyCashflowPounds)}/mo</dd>
        </div>
      </dl>

      <p className="mt-5 text-xs uppercase tracking-[0.14em] text-slate-500">
        Risk Band: <span className="font-semibold text-slate-900">{snapshot.riskLevel}</span>
      </p>
    </section>
  );
}

export type { PropertyPulseCardProps };
