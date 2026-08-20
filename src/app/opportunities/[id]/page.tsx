import Link from "next/link";
import { notFound } from "next/navigation";
import { opportunities } from "@/lib/data";

export function generateStaticParams() {
  return opportunities.map(({ id }) => ({ id }));
}

export default async function OpportunityDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = opportunities.find((opportunity) => opportunity.id === id);
  if (!item) notFound();
  return (
    <main className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <Link
        href="/opportunities"
        className="text-sm font-bold text-[var(--ink-muted)]"
      >
        ← Back to opportunities
      </Link>
      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="flex items-start gap-4">
            <span
              className="flex h-16 w-16 items-center justify-center rounded-2xl text-2xl font-bold"
              style={{ backgroundColor: item.color }}
            >
              {item.company.charAt(0)}
            </span>
            <div>
              <p className="eyebrow">{item.company}</p>
              <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">
                {item.role}
              </h1>
              <p className="mt-3 text-[var(--ink-muted)]">
                {item.location} · {item.type}
              </p>
            </div>
          </div>
          <div className="mt-14 max-w-2xl">
            <p className="eyebrow">The role</p>
            <p className="mt-4 text-xl leading-9">{item.description}</p>
            <p className="mt-8 leading-8 text-[var(--ink-muted)]">
              You will work alongside a generous, multidisciplinary team where
              good questions are valued. This is a place to grow your craft
              while contributing to work people genuinely use.
            </p>
            <h2 className="mt-12 text-2xl font-semibold">
              What you&apos;ll bring
            </h2>
            <ul className="mt-5 space-y-3 text-[var(--ink-muted)]">
              <li>• A point of view and the curiosity to keep refining it.</li>
              <li>• Strong communication, written and spoken.</li>
              <li>• A bias toward thoughtful action over perfect plans.</li>
            </ul>
          </div>
        </div>
        <aside className="h-fit border border-[var(--line)] bg-white p-6">
          <p className="text-sm text-[var(--ink-muted)]">Your fit signal</p>
          <p className="mt-2 text-5xl font-semibold text-[#3b7b5d]">
            {item.match}%
          </p>
          <p className="mt-3 text-sm leading-6 text-[var(--ink-muted)]">
            Based on your interests, skills, and the way you want to work.
          </p>
          <button className="mt-8 w-full rounded-full bg-[var(--foreground)] px-5 py-3 text-sm font-bold text-white">
            Save opportunity
          </button>
          <button className="mt-3 w-full rounded-full border border-[var(--line)] px-5 py-3 text-sm font-bold">
            Share role
          </button>
          <div className="mt-8 border-t border-[var(--line)] pt-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Signals
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-[var(--mint)] px-2.5 py-1 text-xs font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
