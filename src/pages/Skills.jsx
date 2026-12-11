import PageHeader from "../components/common/PageHeader";
import Reveal from "../components/common/Reveal";
import SkillCategory from "../components/skills/SkillCategory";
import { useSkills } from "../lib/portfolioData";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function Skills() {
  useDocumentTitle("Skills");
  const { skillGroups, loading, error } = useSkills();

  return (
    <>
      <PageHeader
        eyebrow="Skills"
        title="Technical Skills & Toolbox"
        description="Core programming, data analytics, and machine learning capabilities organized alongside supporting development tools."
      />
      <div className="mx-auto max-w-6xl space-y-14 px-5 py-14 sm:px-8">
        {error ? (
          <p className="rounded-2xl border border-red-200 bg-white p-5 text-sm text-red-700">
            {error}
          </p>
        ) : loading ? (
          <p className="text-sm text-muted">Loading skills...</p>
        ) : skillGroups.length === 0 ? (
          <p className="text-sm text-muted">No skills published yet.</p>
        ) : (
          skillGroups.map((group) => (
            <section key={group.id}>
              <h2 className="font-heading text-3xl font-semibold">{group.title}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{group.description}</p>
              <div className="mt-8 space-y-8">
                {group.categories.map((category) => (
                  <Reveal key={category.title}>
                    <SkillCategory category={category} />
                  </Reveal>
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </>
  );
}
