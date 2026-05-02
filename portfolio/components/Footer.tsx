import { Code2, GitBranch, Link, Mail } from "lucide-react";
import { personal, socialLinks, type SocialLink } from "@/lib/data";

const ICON_MAP: Partial<Record<SocialLink["icon"], React.ReactNode>> = {
  github: <GitBranch className="w-4 h-4" />,
  linkedin: <Link className="w-4 h-4" />,
  email: <Mail className="w-4 h-4" />,
  twitter: null,
  facebook: <Link className="w-4 h-4" />,
  instagram: <Link className="w-4 h-4" />,
  phone: <Link className="w-4 h-4" />
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40 py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
            <Code2 className="w-3.5 h-3.5 text-primary" />
          </div>
          <span className="text-sm font-semibold text-foreground">
            {personal.name}
          </span>
        </div>

        {/* Copyright */}
        <p className="text-xs text-muted-foreground order-last sm:order-none">
          © {year} {personal.name}. Built with Next.js & Shadcn UI.
        </p>

        {/* Social icons */}
        <div className="flex items-center gap-1">
          {socialLinks.map((link) => {
            const icon = ICON_MAP[link.icon];
            if (!icon) return null;
            return (
              <a
                key={link.label}
                id={`footer-social-${link.label.toLowerCase()}`}
                href={link.href}
                target={link.icon !== "email" ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={link.label}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200"
              >
                {icon}
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
