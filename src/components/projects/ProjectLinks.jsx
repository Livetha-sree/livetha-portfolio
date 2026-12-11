import { ArrowUpRight, Github } from "lucide-react";
import Button from "../common/Button";

export default function ProjectLinks({ project, compact = false }) {
  if (!project.verified && !project.repository && !project.demo) {
    return (
      <p className="text-sm text-muted">Links awaiting verification.</p>
    );
  }

  return (
    <div className={`flex flex-wrap gap-3 ${compact ? "" : "mt-2"}`}>
      {project.repository ? (
        <Button href={project.repository} external variant="secondary">
          <Github size={16} aria-hidden="true" />
          GitHub
        </Button>
      ) : (
        <span className="inline-flex min-h-11 items-center rounded-lg border border-dashed border-line px-4 text-sm text-muted">
          Repository coming soon
        </span>
      )}
      {project.demo ? (
        <Button href={project.demo} external variant="primary">
          Live demo
          <ArrowUpRight size={16} aria-hidden="true" />
        </Button>
      ) : project.verified ? (
        <span className="inline-flex min-h-11 items-center text-sm text-muted">
          Live demo coming soon
        </span>
      ) : null}
    </div>
  );
}
