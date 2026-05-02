import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-4 sm:px-6 relative"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 text-center animate-fade-up">
          <div className="section-label">
            Skills & Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-foreground">
            What I Bring to the Table
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm leading-relaxed">
            I specialize in full-stack web development with a core focus on the React ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((cat, idx) => (
            <div
              key={cat.category}
              id={`skill-cat-${cat.category.toLowerCase().replace(/\s+/g, "-")}`}
              className="animate-fade-up"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-5 text-center">
                {cat.category}
              </h3>
              <div className="flex flex-col gap-3">
                {cat.skills.map((skill) => (
                  <div
                    key={skill}
                    className="capability-card"
                  >
                    <span className="text-sm font-semibold text-foreground tracking-wide">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
