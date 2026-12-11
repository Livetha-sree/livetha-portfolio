import { Link } from "react-router-dom";
import { useProjects } from "../../lib/portfolioData";
import ProjectCard from "../projects/ProjectCard";
import Reveal from "../common/Reveal";
import SectionHeading from "../common/SectionHeading";

export default function FeaturedProjects() {
  const { projects: featured, loading } = useProjects({ featuredOnly: true });

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Featured work"
          title="Selected projects"
          description="Case studies covering predictive modeling with scikit-learn and structured scheduling application design."
        />
        <Link to="/projects" className="inline-flex min-h-11 items-center text-sm font-medium text-accent">
          Browse the project gallery
        </Link>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {loading ? (
          <p className="text-sm text-muted">Loading featured projects...</p>
        ) : featured.length === 0 ? (
          <p className="text-sm text-muted">No featured projects published yet.</p>
        ) : (
          featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.05}>
              <ProjectCard project={project} />
            </Reveal>
          ))
        )}
      </div>
    </section>
  );
}
