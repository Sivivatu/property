import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { isClerkConfigured } from "@/lib/auth/clerk";

export default async function AppHomePage() {
  if (!isClerkConfigured()) {
    redirect("/sign-in");
  }

  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <main className="min-h-screen bg-app-shell px-6 py-12 text-app-ink">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <header className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-5">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-app-muted">Authenticated workspace</p>
            <h1 className="mt-2 font-display text-3xl text-white">Welcome to UK Property Pulse</h1>
          </div>
          <UserButton afterSignOutUrl="/" />
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <article className="rounded-3xl border border-white/10 bg-[#0d1427]/90 p-5">
            <p className="text-xs uppercase tracking-[0.14em] text-[#84f3cf]">Deals</p>
            <p className="mt-3 text-3xl font-semibold">24</p>
            <p className="mt-2 text-sm text-app-muted">Pipeline opportunities with live economics.</p>
          </article>
          <article className="rounded-3xl border border-white/10 bg-[#0d1427]/90 p-5">
            <p className="text-xs uppercase tracking-[0.14em] text-[#84f3cf]">Portfolio NAV</p>
            <p className="mt-3 text-3xl font-semibold">GBP 12.4M</p>
            <p className="mt-2 text-sm text-app-muted">Synced from Convex-backed portfolio models.</p>
          </article>
          <article className="rounded-3xl border border-white/10 bg-[#0d1427]/90 p-5">
            <p className="text-xs uppercase tracking-[0.14em] text-[#84f3cf]">Action queue</p>
            <p className="mt-3 text-3xl font-semibold">7</p>
            <p className="mt-2 text-sm text-app-muted">Tasks needing approval this week.</p>
          </article>
        </section>
      </div>
    </main>
  );
}
