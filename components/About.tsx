import { personal } from "@/lib/data";
import { ArrowRight, Terminal, Code, Cpu } from "lucide-react";

const highlights = [
  {
    icon: <Terminal className="w-5 h-5 text-primary" />,
    title: "Frontend Focus",
    desc: "React, Next.js, and modern CSS frameworks.",
  },
  {
    icon: <Code className="w-5 h-5 text-accent" />,
    title: "Clean Code",
    desc: "Writing maintainable, scalable TypeScript.",
  },
  {
    icon: <Cpu className="w-5 h-5 text-primary" />,
    title: "Full-Stack Ready",
    desc: "Node.js, Express, and database design.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6 relative"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 text-center">
          <div className="section-label">
            About Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Get to know me
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto text-sm leading-relaxed">
            I'm a frontend engineer with a deep passion for building scalable, accessible, and performant web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Bio text */}
          <div className="glass-card p-8 flex flex-col justify-center animate-fade-up">
            <div className="prose prose-zinc dark:prose-invert max-w-none text-muted-foreground leading-relaxed text-sm">
              {personal.bio.map((paragraph, idx) => (
                <p key={idx} className="mb-4">{paragraph}</p>
              ))}
              <p>
                When I'm not writing code, I'm exploring design systems,
                contributing to open source, or learning something new in the
                TypeScript ecosystem.
              </p>
            </div>
            
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary mt-6 hover:text-accent transition-colors group w-fit"
            >
              Let's chat
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Highlights */}
          <div className="flex flex-col gap-4 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass-card p-5 flex items-start gap-4 hover:-translate-y-1 transition-all duration-300 group hover:shadow-[0_8px_30px_rgba(99,102,241,0.2)]"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 border border-primary/10 group-hover:bg-primary/20 group-hover:border-primary/40 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.4)] transition-all duration-300">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}
