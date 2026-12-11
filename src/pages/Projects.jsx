import { useMemo, useState } from "react";
import PageHeader from "../components/common/PageHeader";
import ProjectFilter from "../components/projects/ProjectFilter";
import ProjectGrid from "../components/projects/ProjectGrid";
import { useProjects } from "../lib/portfolioData";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function Projects() {
  useDocumentTitle("Projects");
  const { projects, loading, error } = useProjects();
  const groups = useMemo(
    () => ["All", ...new Set(projects.map((project) => project.filterGroup))],
    [projects],
  );
  const [active, setActive] = useState("All");
  const visible = projects.filter(
    (project) => active === "All" || project.filterGroup === active,
  );

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Projects & Case Studies"
        description="Applied machine learning, Python scheduling systems, and upcoming data analytics case studies."
      />
      <div className="mx-auto max-w-6xl space-y-8 px-5 py-14 sm:px-8">
        {error ? (
          <p className="rounded-2xl border border-red-200 bg-white p-5 text-sm text-red-700">
            {error}
          </p>
        ) : loading ? (
          <p className="text-sm text-muted">Loading projects...</p>
        ) : (
          <>
            <ProjectFilter groups={groups} active={active} onChange={setActive} />
            <ProjectGrid projects={visible} />
          </>
        )}
      </div>
    </>
  );
}
