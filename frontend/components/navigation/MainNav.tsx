import Link from "next/link";

export function MainNav() {
  return (
    <header className="border-b border-borderSoft/70 bg-surface/70 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-textMuted">Knowledge Vault</p>
          <p className="text-sm text-textSoft">Personal knowledge system</p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/" className="rounded-xl border border-borderSoft bg-surfaceSoft px-4 py-2 text-sm text-textMain transition hover:border-primary hover:text-primary">
            Home
          </Link>
          <Link href="/notes" className="rounded-xl border border-borderSoft bg-surfaceSoft px-4 py-2 text-sm text-textMain transition hover:border-primary hover:text-primary">
            Notes
          </Link>
        </div>
      </nav>
    </header>
  );
}
