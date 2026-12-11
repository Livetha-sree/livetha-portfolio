export default function PageHeader({ eyebrow, title, description }) {
  return (
    <header className="border-b border-line bg-card">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        {eyebrow ? (
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </header>
  );
}
