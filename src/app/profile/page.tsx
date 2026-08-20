export default function ProfilePage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-6 border-b border-[var(--line)] pb-10 sm:flex-row sm:items-center">
        <span className="flex h-24 w-24 items-center justify-center rounded-3xl bg-[var(--coral)] text-2xl font-bold">
          AM
        </span>
        <div>
          <p className="eyebrow">Your profile</p>
          <h1 className="mt-2 text-4xl font-semibold">Alex Morgan</h1>
          <p className="mt-2 text-[var(--ink-muted)]">
            Product designer · New York, NY
          </p>
        </div>
        <button className="sm:ml-auto rounded-full border border-[var(--foreground)] px-5 py-3 text-sm font-bold">
          Edit profile
        </button>
      </div>
      <div className="mt-10 grid gap-10 md:grid-cols-[1fr_280px]">
        <div>
          <section>
            <p className="eyebrow">About you</p>
            <p className="mt-4 max-w-2xl text-xl leading-9">
              I&apos;m a product designer who loves making complex systems feel
              more human. Currently looking for a team that cares about craft,
              clarity, and shipping useful things.
            </p>
          </section>
          <section className="mt-12 border-t border-[var(--line)] pt-8">
            <p className="eyebrow">Skills & interests</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                "Product design",
                "User research",
                "Prototyping",
                "Design systems",
                "Climate",
                "Civic tech",
              ].map((tag) => (
                <span
                  className="border border-[var(--line)] bg-white px-3 py-2 text-sm font-semibold"
                  key={tag}
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </div>
        <aside className="border-l border-[var(--line)] pl-6">
          <p className="eyebrow">Profile strength</p>
          <p className="mt-3 text-4xl font-semibold">72%</p>
          <p className="mt-3 text-sm leading-6 text-[var(--ink-muted)]">
            A fuller picture helps us tune your matches.
          </p>
          <p className="mt-8 text-sm font-bold">Next up</p>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">
            Add a project or portfolio link.
          </p>
        </aside>
      </div>
    </main>
  );
}
