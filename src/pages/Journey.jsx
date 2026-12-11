import { motion, useReducedMotion } from "framer-motion";
import PageHeader from "../components/common/PageHeader";
import { journey } from "../data/journey";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function Journey() {
  useDocumentTitle("Journey");
  const reduced = useReducedMotion();

  return (
    <>
      <PageHeader
        eyebrow="Journey"
        title="Experience & Education"
        description="Current Data Science internship and academic progression in Artificial Intelligence and Data Science."
      />
      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
        <ol className="relative space-y-8 border-l border-line pl-8">
          {journey.map((item, index) => (
            <motion.li
              key={item.id}
              className="relative"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <span
                className="absolute -left-[39px] top-2 h-3.5 w-3.5 rounded-full border-2 border-card bg-accent"
                aria-hidden="true"
              />
              <article className="rounded-2xl border border-line bg-card p-6 shadow-card">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  {item.kind} · {item.period}
                </p>
                <h2 className="mt-2 font-heading text-2xl font-semibold">{item.title}</h2>
                <p className="mt-2 text-sm text-muted">{item.organization}</p>
                <ul className="mt-4 space-y-2">
                  {item.details.map((detail) => (
                    <li key={detail} className="text-sm leading-relaxed text-muted">
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            </motion.li>
          ))}
        </ol>
        <p className="mt-8 rounded-2xl border border-dashed border-line bg-card p-5 text-sm leading-relaxed text-muted">
          Open to full-time entry-level Data Analyst, Data Scientist, Junior Data Scientist, and AI / Machine Learning roles.
        </p>
      </div>
    </>
  );
}
