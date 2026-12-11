import SkillCard from "./SkillCard";

export default function SkillCategory({ category }) {
  return (
    <section>
      <h3 className="font-heading text-xl font-semibold text-ink">{category.title}</h3>
      <ul
        className={`mt-4 grid gap-3 ${
          category.prominent ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4"
        }`}
      >
        {category.items.map((item) => (
          <li key={item.name}>
            <SkillCard
              name={item.name}
              icon={item.icon}
              prominent={category.prominent}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
