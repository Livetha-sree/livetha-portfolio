export default function ProjectFilter({ groups, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
      {groups.map((group) => {
        const selected = group === active;
        return (
          <button
            key={group}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(group)}
            className={`min-h-11 rounded-lg px-4 text-sm transition-colors ${
              selected
                ? "bg-ink text-white"
                : "border border-line bg-card text-ink hover:border-accent"
            }`}
          >
            {group}
          </button>
        );
      })}
    </div>
  );
}
