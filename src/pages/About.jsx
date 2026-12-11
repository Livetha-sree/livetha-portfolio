import PageHeader from "../components/common/PageHeader";
import Reveal from "../components/common/Reveal";
import { useProfile } from "../lib/portfolioData";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function About() {
  useDocumentTitle("About");
  const { profile } = useProfile();
  const { about, education, careerTargets } = profile;

  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Analytical mindset, grounded in AI and Data Science."
        description="My academic background, technical interests, and structured approach to solving problems with data."
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-14 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <section className="h-full rounded-2xl border border-line bg-card p-6 shadow-card">
            <h2 className="font-heading text-2xl font-semibold">Education</h2>
            <p className="mt-4 font-medium text-ink">{education.degree}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{education.college}</p>
            <p className="mt-2 font-mono text-xs text-accent">Batch {education.batch}</p>
            <div className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
              {about.introduction.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        </Reveal>
        <Reveal delay={0.05}>
          <section className="h-full rounded-2xl border border-line bg-card p-6 shadow-card">
            <h2 className="font-heading text-2xl font-semibold">Professional objectives</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">{about.objectives}</p>
            <ul className="mt-4 space-y-2">
              {careerTargets.map((role) => (
                <li key={role} className="rounded-lg bg-chip px-3 py-2 text-sm text-ink">
                  {role}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
        <Reveal>
          <section className="rounded-2xl border border-line bg-card p-6 shadow-card">
            <h2 className="font-heading text-2xl font-semibold">Data analytics</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">{about.analytics}</p>
          </section>
        </Reveal>
        <Reveal delay={0.05}>
          <section className="rounded-2xl border border-line bg-card p-6 shadow-card">
            <h2 className="font-heading text-2xl font-semibold">Machine learning</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">{about.machineLearning}</p>
          </section>
        </Reveal>
        <Reveal>
          <section className="rounded-2xl border border-line bg-card p-6 shadow-card">
            <h2 className="font-heading text-2xl font-semibold">Problem-solving approach</h2>
            <ol className="mt-4 space-y-3">
              {about.approach.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="font-mono text-xs text-accent">{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </section>
        </Reveal>
        <Reveal delay={0.05}>
          <section className="rounded-2xl border border-line bg-card p-6 shadow-card">
            <h2 className="font-heading text-2xl font-semibold">Learning journey</h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
              {about.learning.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        </Reveal>
      </div>
    </>
  );
}
