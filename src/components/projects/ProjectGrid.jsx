import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects }) {
  if (projects.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-line bg-card p-8 text-sm text-muted">
        No projects match this filter.
      </p>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
