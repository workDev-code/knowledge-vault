const featureCards = [
  ["Daily Notes", "Capture what you learn every day and preserve the context behind it."],
  ["Timeline", "Browse knowledge across days, weeks, months, and years."],
  ["Topics", "Organize notes by subject, tags, and learning themes."],
  ["Summaries", "Generate reflection layers over your raw learning history."],
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <section className="rounded-3xl border border-borderSoft bg-gradient-to-br from-surface to-surfaceSoft p-10 shadow-glow">
        <p className="text-sm uppercase tracking-[0.3em] text-textMuted">Knowledge Vault</p>
        <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-tight text-textMain">
          Build a living system for everything you learn.
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-textSoft">
          Knowledge Vault helps capture, organize, search, and revisit your learning across days,
          weeks, months, and years. The long-term goal is to turn scattered notes into a structured
          personal knowledge system with AI-assisted reflection and recall.
        </p>
        <div className="mt-8 flex gap-4">
          <a href="/notes" className="rounded-xl bg-primaryStrong px-5 py-3 font-medium text-white transition hover:bg-primary">
            Open Notes Workspace
          </a>
          <a href="#features" className="rounded-xl border border-borderSoft bg-surfaceSoft px-5 py-3 font-medium text-textMain transition hover:border-primary hover:text-primary">
            Explore Features
          </a>
        </div>
      </section>

      <section id="features" className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {featureCards.map(([title, description]) => (
          <article key={title} className="rounded-2xl border border-borderSoft bg-surface p-6 transition hover:-translate-y-0.5 hover:border-primary/60">
            <h2 className="text-xl font-semibold text-textMain">{title}</h2>
            <p className="mt-3 text-sm leading-7 text-textSoft">{description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
