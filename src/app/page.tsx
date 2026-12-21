// Temporary preview of the design system. The real home page replaces this.
export default function Home() {
  return (
    <main className="mx-auto w-full max-w-[1200px] px-6 py-20">
      <h1 className="text-4xl font-bold tracking-tight">Design system preview</h1>
      <p className="mt-4 text-muted">Muted text for secondary information.</p>
      <div className="mt-8 flex gap-4">
        <span className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground">
          Primary button
        </span>
        <span className="rounded-lg border border-border bg-surface px-5 py-3 font-semibold">
          Outline button
        </span>
        <span className="rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent-strong">
          Coral tag
        </span>
      </div>
    </main>
  );
}
