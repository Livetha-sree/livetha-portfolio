import { Link, useParams } from "react-router-dom";
import CaseStudyLayout from "../components/projects/CaseStudyLayout";
import { useProject } from "../lib/portfolioData";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function ProjectDetails() {
  const { slug } = useParams();
  const { project, loading, error } = useProject(slug);
  useDocumentTitle(project ? project.title : "Project");

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <p className="text-sm text-muted">Loading case study...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <h1 className="font-heading text-3xl font-semibold">Unable to load project</h1>
        <p className="mt-3 text-sm text-red-700">{error}</p>
        <Link to="/projects" className="mt-6 inline-flex min-h-11 items-center text-sm font-medium text-accent">
          Return to projects
        </Link>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <h1 className="font-heading text-4xl font-semibold">Project not found</h1>
        <p className="mt-4 text-muted">
          That case study is not in the project list.
        </p>
        <Link to="/projects" className="mt-6 inline-flex min-h-11 items-center text-sm font-medium text-accent">
          Return to projects
        </Link>
      </div>
    );
  }

  return <CaseStudyLayout project={project} />;
}
