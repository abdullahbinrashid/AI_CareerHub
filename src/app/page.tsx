import Link from "next/link";
import { opportunities } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <section className="grid-paper border-b border-[var(--line)] px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
          <div>
            <p className="eyebrow mb-5">A clearer way forward</p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[.98] sm:text-7xl">
              Make your next move{" "}
              <span className="text-[#3b7b5d]">matter.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--ink-muted)]">
              AI CareerHub brings the right opportunities, useful reflection,
              and a little momentum into one focused space.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="rounded-full bg-[var(--foreground)] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#31533f]"
              >
                Open your dashboard{" "}
                <span className="ml-3 text-[var(--lime)]">↗</span>
              </Link>
              <Link
                href="/opportunities"
                className="rounded-full border border-[var(--foreground)] px-6 py-3 text-sm font-bold transition hover:bg-white"
              >
                Explore opportunities
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-[2rem] bg-[var(--foreground)] p-6 text-white shadow-2xl shadow-[#17251f]/10">
              <div className="flex items-center justify-between text-xs text-[#b9c8bd]">
                <span>YOUR WEEKLY SIGNAL</span>
                <span>08.20.26</span>
              </div>
              <div className="mt-14 border-l-2 border-[var(--lime)] pl-5">
                <p className="font-[family-name:var(--font-space-grotesk)] text-3xl leading-tight">
                  “The best career is the one you keep becoming ready for.”
                </p>
                <p className="mt-5 text-sm text-[#b9c8bd]">
                  Small steps, consistently noticed.
                </p>
              </div>
              <div className="mt-14 flex items-end justify-between">
                <div>
                  <p className="text-4xl font-bold text-[var(--lime)]">12</p>
                  <p className="mt-1 text-xs text-[#b9c8bd]">
                    new matches this week
                  </p>
                </div>
                <span className="text-5xl text-[#587966]">✳</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Worth a look</p>
            <h2 className="mt-2 text-3xl font-semibold">
              Opportunities with signal
            </h2>
          </div>
          <Link
            href="/opportunities"
            className="hidden text-sm font-bold underline decoration-[var(--lime)] decoration-2 underline-offset-4 sm:block"
          >
            View all →
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {opportunities.map((item) => (
            <Link
              href={`/opportunities/${item.id}`}
              key={item.id}
              className="group border border-[var(--line)] bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold"
                  style={{ backgroundColor: item.color }}
                >
                  {item.company.charAt(0)}
                </span>
                <span className="text-xs font-bold text-[#3b7b5d]">
                  {item.match}% match
                </span>
              </div>
              <p className="mt-8 text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                {item.company}
              </p>
              <h3 className="mt-1 text-xl font-semibold group-hover:text-[#3b7b5d]">
                {item.role}
              </h3>
              <p className="mt-3 text-sm text-[var(--ink-muted)]">
                {item.location}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
