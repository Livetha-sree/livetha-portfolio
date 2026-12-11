import { useProfile } from "../../lib/portfolioData";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";

export default function Introduction() {
  const { profile } = useProfile();

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <Reveal>
          <SectionHeading
            eyebrow="Introduction"
            title="Turning raw data into clear, actionable insights."
            description="My focus sits between asking the right analytical question, exploring the underlying data, and building practical models."
          />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
            {profile.about.introduction.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <aside className="rounded-2xl border border-line bg-card p-6 shadow-card">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              Roles I am seeking
            </p>
            <ul className="mt-4 space-y-3">
              {profile.careerTargets.map((role) => (
                <li key={role} className="flex items-start gap-3 text-sm text-ink">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {role}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-4 text-sm leading-relaxed text-muted">
              {profile.education.degree}
              <span className="mt-1 block">{profile.education.college}</span>
              <span className="mt-1 block font-mono text-xs">Batch {profile.education.batch}</span>
            </p>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
