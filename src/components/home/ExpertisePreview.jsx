import { BarChart3, Brain, Code2, Database } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";

const items = [
  {
    title: "Python",
    text: "The language I use for analysis, modeling, and the applications behind GreenAI and DayWise.",
    icon: Code2,
  },
  {
    title: "SQL",
    text: "A primary skill for working with structured data alongside Python.",
    icon: Database,
  },
  {
    title: "Analytics",
    text: "Cleaning, exploration, statistics, Excel, Power BI, and visual summaries.",
    icon: BarChart3,
  },
  {
    title: "Machine learning",
    text: "Scikit-learn workflows, including the Random Forest model in GreenAI.",
    icon: Brain,
  },
];

export default function ExpertisePreview() {
  return (
    <section className="bg-card/70">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Technical focus"
            title="Core technical focus"
            description="Python, SQL, data analytics, and machine learning form the foundation of my work."
          />
          <Link to="/skills" className="inline-flex min-h-11 items-center text-sm font-medium text-accent">
            View all skills
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="h-full rounded-2xl border border-line bg-card p-5 shadow-card">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-chip text-accent">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
