"use client";

import { useState } from "react";
import { Disclosure } from "@/components/playground/Disclosure";
import { Modal } from "@/components/playground/Modal";
import { Tabs, type TabDefinition } from "@/components/playground/Tabs";

function ModalDemo() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="border border-dashed border-[#9bb5a5] bg-[#f7fbf8] p-6">
        <p className="text-sm text-[var(--ink-muted)]">
          Open the dialog to test keyboard focus management and the close
          controls.
        </p>
        <button
          type="button"
          className="mt-5 rounded-full bg-[var(--foreground)] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#31533f] focus:outline-2 focus:outline-offset-2 focus:outline-[#3b7b5d]"
          onClick={() => setIsModalOpen(true)}
        >
          Open modal
        </button>
      </div>
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Save this opportunity?"
      >
        <p className="leading-7 text-[var(--ink-muted)]">
          Keep this role close while you decide whether it is the right next
          step.
        </p>
        <label className="mt-6 block text-sm font-bold" htmlFor="modal-note">
          Add a note
        </label>
        <textarea
          id="modal-note"
          className="mt-2 min-h-24 w-full border border-[var(--line)] bg-white p-3 text-sm outline-none focus:border-[#3b7b5d]"
          placeholder="What caught your attention?"
        />
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            className="rounded-full border border-[var(--line)] px-5 py-3 text-sm font-bold transition hover:bg-white focus:outline-2 focus:outline-offset-2 focus:outline-[#3b7b5d]"
            onClick={() => setIsModalOpen(false)}
          >
            Cancel
          </button>
          <button
            type="button"
            className="rounded-full bg-[var(--lime)] px-5 py-3 text-sm font-bold text-[var(--foreground)] transition hover:brightness-95 focus:outline-2 focus:outline-offset-2 focus:outline-[#3b7b5d]"
            onClick={() => setIsModalOpen(false)}
          >
            Save opportunity
          </button>
        </div>
      </Modal>
    </>
  );
}

const sampleTabs: TabDefinition[] = [
  {
    id: "overview",
    label: "Overview",
    content: (
      <div>
        <h3 className="text-lg font-semibold">
          Design work with a point of view
        </h3>
        <p className="mt-2 text-sm leading-6 text-[var(--ink-muted)]">
          A quick view of the roles, teams, and ideas currently shaping
          Alex&apos;s search.
        </p>
      </div>
    ),
  },
  {
    id: "skills",
    label: "Skills",
    content: (
      <div>
        <h3 className="text-lg font-semibold">The tools behind the work</h3>
        <p className="mt-2 text-sm leading-6 text-[var(--ink-muted)]">
          Product design, user research, prototyping, and design systems are the
          current focus.
        </p>
      </div>
    ),
  },
  {
    id: "notes",
    label: "Notes",
    content: (
      <div>
        <h3 className="text-lg font-semibold">A place for useful context</h3>
        <p className="mt-2 text-sm leading-6 text-[var(--ink-muted)]">
          Save the details that help turn a promising opportunity into a
          thoughtful next step.
        </p>
      </div>
    ),
  },
];

function TabsDemo() {
  return (
    <div className="border border-dashed border-[#9bb5a5] bg-[#f7fbf8] p-6">
      <Tabs tabs={sampleTabs} ariaLabel="Career profile views" />
    </div>
  );
}

function DisclosureDemo() {
  return (
    <div className="border border-dashed border-[#9bb5a5] bg-[#f7fbf8] px-6">
      <Disclosure title="What makes a good opportunity?" defaultOpen>
        Look for a clear problem, a thoughtful team, and enough room to learn in
        public. The role should make you curious before it makes you qualified.
      </Disclosure>
      <Disclosure title="How should I prepare for a first conversation?">
        Bring two specific questions about the work and one short story about a
        project where your point of view changed the outcome.
      </Disclosure>
      <Disclosure title="What belongs in a portfolio?">
        Include the context, your decisions, and what you learned, not only the
        final polished screen. A concise story is often more useful than a large
        gallery.
      </Disclosure>
    </div>
  );
}

const sections = [
  {
    number: "01",
    name: "Modal Dialog",
    description:
      "A focused surface for decisions, confirmations, and short tasks.",
    component: <ModalDemo />,
  },
  {
    number: "02",
    name: "Tabs",
    description:
      "A compact way to move between related views of career information.",
    component: <TabsDemo />,
  },
  {
    number: "03",
    name: "Disclosure",
    description:
      "A progressive reveal for details that are useful when you need them.",
    component: <DisclosureDemo />,
  },
];

export default function PlaygroundPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <p className="eyebrow">The playground</p>
        <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">
          Interactive component playground.
        </h1>
        <p className="mt-4 text-lg leading-8 text-[var(--ink-muted)]">
          A focused space to explore the interface building blocks of AI
          CareerHub.
        </p>
      </div>

      <div className="mt-12 border-t border-[var(--line)]">
        {sections.map((section) => (
          <section
            key={section.name}
            className="grid gap-6 border-b border-[var(--line)] py-8 md:grid-cols-[180px_1fr] md:gap-10 md:py-10"
          >
            <div>
              <p className="text-xs font-bold tracking-wider text-[#3b7b5d]">
                {section.number}
              </p>
              <h2 className="mt-2 text-2xl font-semibold">{section.name}</h2>
            </div>
            <div>
              <p className="max-w-xl text-sm leading-6 text-[var(--ink-muted)]">
                {section.description}
              </p>
              <div className="mt-5">{section.component}</div>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
