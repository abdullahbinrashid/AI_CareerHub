import Link from "next/link";
import type { Opportunity } from "@/lib/data";

export function OpportunityCard({ item }: { item: Opportunity }) {
  return (
    <Link
      href={`/opportunities/${item.id}`}
      className="group grid gap-5 border-b border-[var(--line)] py-6 sm:grid-cols-[1fr_auto] sm:items-center"
    >
      <div className="flex gap-4">
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl font-bold"
          style={{ backgroundColor: item.color }}
        >
          {item.company.charAt(0)}
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
            {item.company}
          </p>
          <h2 className="mt-1 text-xl font-semibold group-hover:text-[#3b7b5d]">
            {item.role}
          </h2>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">
            {item.location} · {item.type}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-5 sm:text-right">
        <div>
          <p className="text-lg font-bold text-[#3b7b5d]">{item.match}%</p>
          <p className="text-xs text-[var(--ink-muted)]">match</p>
        </div>
        <span className="text-xl transition group-hover:translate-x-1">→</span>
      </div>
    </Link>
  );
}
