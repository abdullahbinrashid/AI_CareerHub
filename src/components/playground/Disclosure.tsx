"use client";

import { useId, useState, type ReactNode } from "react";

export interface DisclosureProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export function Disclosure({
  title,
  children,
  defaultOpen = false,
}: DisclosureProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentId = useId();

  return (
    <div className="border-b border-[var(--line)] last:border-b-0">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => setIsOpen((open) => !open)}
        className="flex w-full items-center justify-between gap-5 py-4 text-left text-sm font-bold transition hover:text-[#3b7b5d] focus:outline-2 focus:outline-offset-2 focus:outline-[#3b7b5d]"
      >
        <span>{title}</span>
        <span
          aria-hidden="true"
          className="flex h-7 w-7 shrink-0 items-center justify-center border border-[var(--line)] text-lg font-normal leading-none"
        >
          {isOpen ? "−" : "+"}
        </span>
      </button>
      <div
        id={contentId}
        hidden={!isOpen}
        className="pb-5 pr-12 text-sm leading-6 text-[var(--ink-muted)]"
      >
        {children}
      </div>
    </div>
  );
}
