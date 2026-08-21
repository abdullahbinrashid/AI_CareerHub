import { Chat } from "@/components/ai-assistant/chat";

export default function AIAssistantPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <p className="eyebrow">A thoughtful second opinion</p>
        <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">
          AI Career Assistant
        </h1>
        <p className="mt-4 text-lg leading-8 text-[var(--ink-muted)]">
          Bring a question about your next move. We can turn a vague feeling
          into a clearer plan.
        </p>
      </div>
      <Chat />
    </main>
  );
}
