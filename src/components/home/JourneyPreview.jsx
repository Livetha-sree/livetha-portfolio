import { Link } from "react-router-dom";
import { journey } from "../../data/journey";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";

export default function JourneyPreview() {
  return (
    <section className="bg-card/70">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <SectionHeading
            eyebrow="Journey"
            title="Experience & academic foundation"
            description="Current hands-on experience as a Data Science Intern alongside a B.Tech in Artificial Intelligence and Data Science."
          />
          <Link to="/journey" className="mt-6 inline-flex min-h-11 items-center text-sm font-medium text-accent">
            Open the full timeline
          </Link>
        </Reveal>
        <div className="space-y-4">
          {journey.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <article className="rounded-2xl border border-line bg-card p-6 shadow-card">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  {item.kind} · {item.period}
                </p>
                <h3 className="mt-2 font-heading text-xl font-semibold sm:text-2xl">{item.title}</h3>
                <p className="mt-1.5 text-sm font-medium text-ink/80">{item.organization}</p>
                {item.details?.[0] ? (
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.details[0]}</p>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
