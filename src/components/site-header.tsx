"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  ["Dashboard", "/dashboard"],
  ["Opportunities", "/opportunities"],
  ["AI Assistant", "/ai-assistant"],
  ["Profile", "/profile"],
  ["Playground", "/playground"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b border-[var(--line)] bg-[var(--background)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 font-[family-name:var(--font-space-grotesk)] text-lg font-bold"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--foreground)] text-sm text-[var(--lime)]">
            +
          </span>
          AI CareerHub
        </Link>
        <nav
          className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-[65px] z-20 flex-col gap-1 border-b border-[var(--line)] bg-[var(--background)] p-4 lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0`}
        >
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="rounded-md px-3 py-2 text-sm font-semibold text-[var(--ink-muted)] transition hover:bg-white hover:text-[var(--foreground)]"
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/profile"
            className="mt-2 flex items-center gap-2 border-t border-[var(--line)] px-3 pt-3 text-sm font-semibold lg:mt-0 lg:border-0 lg:px-0 lg:pt-0"
            onClick={() => setOpen(false)}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--coral)] text-xs font-bold">
              AM
            </span>{" "}
            Alex Morgan
          </Link>
        </nav>
        <button
          type="button"
          aria-label="Toggle navigation"
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-md border border-[var(--line)] lg:hidden"
          onClick={() => setOpen(!open)}
        >
          <span className="h-0.5 w-4 bg-[var(--foreground)]" />
          <span className="h-0.5 w-4 bg-[var(--foreground)]" />
        </button>
      </div>
    </header>
  );
}
