import { Download } from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import { journey } from "../data/journey";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { skillGroups } from "../data/skills";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function Resume() {
  useDocumentTitle("Resume");
  const { resume, education, careerTargets } = profile;
  const experienceItems = journey.filter((item) => item.kind === "Experience");
  const primary = [
    ...new Set(
      skillGroups[0].categories.flatMap((category) =>
        category.items.map((item) => item.name),
      ),
    ),
  ];
  const publishedProjects = projects.filter((project) => project.verified);

  return (
    <>
      <PageHeader
        eyebrow="Resume"
        title="Resume & Profile Summary"
        description="Summary of verified education, technical skills, and completed projects, with PDF download support."
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-14 sm:px-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="h-fit rounded-2xl border border-line bg-card p-6 shadow-card">
          <h2 className="font-heading text-xl font-semibold">Download</h2>
          {resume.available ? (
            <a
              href={resume.path}
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink px-4 text-sm font-medium text-white"
              download
            >
              <Download size={16} aria-hidden="true" />
              Download resume
            </a>
          ) : (
            <>
              <button
                type="button"
                disabled
                className="mt-4 inline-flex min-h-11 cursor-not-allowed items-center gap-2 rounded-lg bg-ink/40 px-4 text-sm font-medium text-white"
              >
                <Download size={16} aria-hidden="true" />
                Resume PDF not uploaded
              </button>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Place the file at{" "}
                <code className="font-mono text-ink">public/documents/Livetha-Sree-Resume.pdf</code>{" "}
                and set <code className="font-mono text-ink">resume.available</code> to true in{" "}
                <code className="font-mono text-ink">src/data/profile.js</code>.
              </p>
            </>
          )}
        </aside>
        <div className="space-y-6">
          <section className="rounded-2xl border border-dashed border-line bg-soft p-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Resume preview
            </p>
            {resume.available ? (
              <div className="mt-4 overflow-hidden rounded-xl border border-line bg-card">
                <iframe
                  title={`${profile.name} Resume PDF`}
                  src={resume.path}
                  className="h-[540px] w-full"
                />
              </div>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-muted">
                The downloadable PDF resume is currently being prepared. Below is a structured summary of my verified academic profile, skills, and completed projects.
              </p>
            )}
          </section>
          <section className="rounded-2xl border border-line bg-card p-6 shadow-card">
            <h2 className="font-heading text-2xl font-semibold">{profile.name}</h2>
            <p className="mt-1 text-sm text-accent">{profile.headline}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">{profile.description}</p>
          </section>
          <section className="rounded-2xl border border-line bg-card p-6 shadow-card">
            <h2 className="font-heading text-xl font-semibold">Education</h2>
            <p className="mt-3 text-sm font-medium">{education.degree}</p>
            <p className="mt-1 text-sm text-muted">{education.college}</p>
            <p className="mt-1 font-mono text-xs text-muted">Batch {education.batch}</p>
          </section>
          <section className="rounded-2xl border border-line bg-card p-6 shadow-card">
            <h2 className="font-heading text-xl font-semibold">Skills</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {primary.map((skill) => (
                <li key={skill} className="rounded-md bg-chip px-2 py-1 text-xs text-ink">
                  {skill}
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-2xl border border-line bg-card p-6 shadow-card">
            <h2 className="font-heading text-xl font-semibold">Projects</h2>
            <ul className="mt-4 space-y-3">
              {publishedProjects.map((project) => (
                <li key={project.slug}>
                  <p className="text-sm font-medium text-ink">{project.title}</p>
                  <p className="text-sm text-muted">{project.category}</p>
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-2xl border border-line bg-card p-6 shadow-card">
            <h2 className="font-heading text-xl font-semibold">Experience</h2>
            {experienceItems.length > 0 ? (
              <ul className="mt-4 space-y-4">
                {experienceItems.map((item) => (
                  <li key={item.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-medium text-ink">{item.title}</p>
                      <span className="font-mono text-xs text-accent">{item.period}</span>
                    </div>
                    <p className="mt-0.5 text-sm text-muted">{item.organization}</p>
                    {item.details?.map((detail) => (
                      <p key={detail} className="mt-1.5 text-sm leading-relaxed text-muted">
                        {detail}
                      </p>
                    ))}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-muted">
                No employment history has been added.
              </p>
            )}
            <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-muted">
              Target roles: {careerTargets.join(", ")}.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
