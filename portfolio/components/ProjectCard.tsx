import Image from "next/image";
import { ExternalLink, GitBranch } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export interface ProjectCardProps {
  id: string;
  image: string;
  title: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
  featured?: boolean;
}

export default function ProjectCard({
  id,
  image,
  title,
  description,
  tags,
  github,
  live,
  featured,
}: ProjectCardProps) {
  return (
    <div
      id={`project-card-${id}`}
      className="glass-card flex flex-col overflow-hidden group h-full"
    >
      {/* Project Image */}
      <div className="relative w-full aspect-video overflow-hidden bg-muted">
        {image ? (
          <>
            <Image
              src={image}
              alt={`${title} screenshot`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="project-img-overlay" />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-4xl opacity-30">🖥️</div>
          </div>
        )}

        {featured && (
          <div className="absolute top-3 left-3 z-10">
            <span className="px-3 py-1 text-[10px] font-bold rounded-full bg-gradient-to-r from-primary to-accent text-white uppercase tracking-wider shadow-[0_0_15px_rgba(99,102,241,0.6)] backdrop-blur-md border border-white/20">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 pt-4 transition-transform duration-500 group-hover:-translate-y-1">
        <h3 className="text-lg font-bold leading-tight text-foreground group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent transition-all duration-300 mb-2">
          {title}
        </h3>

        <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="bg-primary/10 hover:bg-primary/20 text-primary text-[11px] font-semibold px-2.5 py-1 rounded-md border border-primary/20 transition-all duration-300 hover:shadow-[0_0_10px_rgba(99,102,241,0.3)] hover:border-primary/50"
            >
              {tag}
            </Badge>
          ))}
        </div>

        {/* Links */}
        {(github || live) && (
          <div className="flex items-center gap-2 mt-auto">
            {github && (
              <a
                id={`project-${id}-github`}
                href={github}
                target="_blank"
                rel="noreferrer"
                className="btn-outline flex-1 justify-center py-2"
              >
                <GitBranch className="w-3.5 h-3.5" />
                GitHub
              </a>
            )}
            {live && (
              <a
                id={`project-${id}-live`}
                href={live}
                target="_blank"
                rel="noreferrer"
                className="btn-primary flex-1 justify-center py-2"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Live Demo
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
