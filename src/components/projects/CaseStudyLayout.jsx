import { Link } from "react-router-dom";
import ProjectLinks from "./ProjectLinks";
import ProjectMark from "./ProjectMark";

export default function CaseStudyLayout({ project }) {
  return (
    <article>
      <header className="border-b border-line bg-card">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              {project.category}
            </p>
            <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              {project.summary}
            </p>
            <p className="mt-4 inline-flex rounded-md bg-chip px-3 py-1 font-mono text-xs uppercase tracking-wide text-ink">
              {project.status}
            </p>
          </div>
          <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line">
            {project.image ? (
              <img src={project.image} alt="" className="h-full w-full object-cover" />
            ) : (
              <ProjectMark slug={project.slug} />
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="space-y-10">
          {!project.verified ? (
            <div className="rounded-2xl border border-dashed border-accent/40 bg-chip p-5 text-sm leading-relaxed text-ink">
              This project entry is currently awaiting verification. Additional methodology, technical details, and links will be published once confirmed.
            </div>
          ) : null}
          {project.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-heading text-2xl font-semibold text-ink">{section.heading}</h2>
              <div className="mt-3 space-y-3">
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
              {section.bullets ? (
                <ul className="mt-4 space-y-2">
                  {section.bullets.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-ink">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <aside className="h-fit space-y-4 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-line bg-card p-5 shadow-card">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Links</p>
            <div className="mt-4">
              <ProjectLinks project={project} compact />
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-card p-5 shadow-card">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Technology
            </p>
            {project.technologies.length > 0 ? (
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li key={tech} className="rounded-md bg-chip px-2 py-1 text-xs text-ink">
                    {tech}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-muted">Not listed yet.</p>
            )}
          </div>
          <Link to="/projects" className="inline-flex min-h-11 items-center text-sm font-medium text-accent">
            Back to all projects
          </Link>
        </aside>
      </div>
    </article>
  );
}
