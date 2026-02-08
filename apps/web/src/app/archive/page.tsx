import Link from "next/link";

const ARCHIVED_ROUTES = ["/archive/1", "/archive/2", "/archive/3", "/archive/4", "/archive/5"];

export default function ArchivePage() {
  return (
    <main className="min-h-screen bg-[#070a11] px-6 py-20 text-[#d8def1]">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs uppercase tracking-[0.22em] text-[#7f8bb2]">Archived Concepts</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Previous Route Experiments</h1>
        <p className="mt-4 max-w-2xl text-sm text-[#9facd8]">
          These were the first five style explorations. They are preserved for reference while the primary landing page moves to a new direction.
        </p>
        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {ARCHIVED_ROUTES.map((route) => (
            <Link
              key={route}
              href={route}
              className="rounded-2xl border border-[#2a375f] bg-[#0c1325] px-5 py-4 text-sm transition hover:border-[#5a73c6] hover:text-white"
            >
              Open {route}
            </Link>
          ))}
        </div>
        <Link
          href="/"
          className="mt-10 inline-flex rounded-full border border-[#5169b4] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[#bdd0ff] transition hover:bg-[#5169b4] hover:text-[#070a11]"
        >
          Back to primary landing page
        </Link>
      </div>
    </main>
  );
}
