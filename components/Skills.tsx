import { skillCategories } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="border-t border-border bg-wash py-20 sm:py-28">
      <div className="page-column">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Skills
        </h2>
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category) => (
            <div key={category.id}>
              <h3 className="border-b border-foreground pb-3 text-base font-semibold">
                {category.label}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {category.skills.map((skill) => (
                  <li key={skill.name} className="text-base text-muted">
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
