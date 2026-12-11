import { useProfile } from "../../lib/portfolioData";

export default function ProfilePhoto({ className = "" }) {
  const { profile } = useProfile();
  const { photo, monogram, name } = profile;

  return (
    <figure className={className}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-card shadow-card">
        {photo.available ? (
          <img
            src={photo.src}
            alt={photo.alt}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center bg-soft px-6 text-center">
            <span className="font-heading text-5xl font-semibold text-ink" aria-hidden="true">
              {monogram}
            </span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Professional photograph of {name} will appear here.
            </p>
          </div>
        )}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/10 to-transparent"
          aria-hidden="true"
        />
      </div>
      {photo.available ? null : (
        <figcaption className="mt-3 text-xs leading-relaxed text-muted">
          Add the photo at <code className="font-mono text-ink">public/images/profile.jpg</code>, then
          set <code className="font-mono text-ink">photo.available</code> to true in{" "}
          <code className="font-mono text-ink">src/data/profile.js</code>.
        </figcaption>
      )}
    </figure>
  );
}
