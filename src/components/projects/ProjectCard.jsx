import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Button from "../common/Button";
import ProjectLinks from "./ProjectLinks";
import ProjectMark from "./ProjectMark";

export default function ProjectCard({ project }) {
  const reduced = useReducedMotion();

  return (
    <motion.article
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-card transition-shadow duration-200 hover:shadow-card-hover"
      whileHover={reduced ? undefined : { y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative aspect-[16/10] border-b border-line">
        {project.image ? (
          <img
            src={project.image}
            alt=""
            className="h-full w-full object-cover"
          />
        ) : (
          <ProjectMark slug={project.slug} />
        )}
        <span className="absolute left-4 top-4 rounded-md bg-ink px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide text-white">
          {project.status}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
          {project.category}
        </p>
        <h3 className="mt-2 font-heading text-xl font-semibold leading-snug text-ink">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary}</p>
        {project.technologies.length > 0 ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md bg-chip px-2 py-1 text-xs text-ink"
              >
                {tech}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-xs text-muted">Technology list not published yet.</p>
        )}
        <div className="mt-6 flex flex-1 flex-col justify-end gap-4">
          <Button to={`/projects/${project.slug}`}>
            View Case Study
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
          <ProjectLinks project={project} compact />
        </div>
      </div>
    </motion.article>
  );
}
