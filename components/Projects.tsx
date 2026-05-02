import { projects } from "@/lib/data";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-14 text-center animate-fade-up">
          <div className="section-label">
            Portfolio
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-foreground">
            Selected Works
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
            A curated set of projects I've built — ranging from developer tools
            to full-stack applications.
          </p>
        </div>

        {/* Featured projects (larger 2-col) */}
        {featured.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 mb-12">
            {featured.map((project, idx) => (
              <div key={project.id} className="animate-fade-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                <ProjectCard {...project} />
              </div>
            ))}
          </div>
        )}

        {/* Rest of projects (3-col) */}
        {rest.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {rest.map((project, idx) => (
              <div key={project.id} className="animate-fade-up" style={{ animationDelay: `${(idx + featured.length) * 0.1}s` }}>
                <ProjectCard {...project} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
