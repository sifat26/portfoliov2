"use client";

import Image from "next/image";
import { GitBranch, Mail, X, ArrowDown, FileText, Link, Code2, Database, Layout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { personal, socialLinks, type SocialLink } from "@/lib/data";

const iconMap: Record<SocialLink["icon"], React.ReactNode> = {
  github: <GitBranch className="w-4 h-4" />,
  linkedin: <Link className="w-4 h-4" />,
  twitter: <X className="w-4 h-4" />,
  email: <Mail className="w-4 h-4" />,
  facebook: <Link className="w-4 h-4" />,
  instagram: <Link className="w-4 h-4" />,
  phone: <Link className="w-4 h-4" />
};

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Orbs */}
      <div className="orb orb-1 z-0"></div>
      <div className="orb orb-2 z-0"></div>
      <div className="absolute inset-0 grid-bg z-0 pointer-events-none opacity-40" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
        
        {/* Profile Image with Floating Badges */}
        <div className="relative mb-8 animate-fade-up">
          {/* Animated Glow Behind Image */}
          <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl animate-pulse-slow z-0" style={{ transform: 'scale(1.2)' }}></div>
          
          <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-[3px] border-primary/30 p-1 bg-background/80 backdrop-blur-md z-10 overflow-visible shadow-[0_0_30px_rgba(99,102,241,0.2)]">
            <Image
              src={personal.image}
              alt={personal.name}
              fill
              className="rounded-full object-cover p-1"
            />
          </div>
          
          {/* Floating Badges */}
          <div className="absolute -left-6 top-4 glass-card px-3 py-2 flex items-center gap-2 rounded-xl float-1 z-20">
            <Code2 className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold">React</span>
          </div>
          <div className="absolute -right-8 top-12 glass-card px-3 py-2 flex items-center gap-2 rounded-xl float-2 z-20">
            <Layout className="w-4 h-4 text-accent" />
            <span className="text-xs font-semibold">Next.js</span>
          </div>
          <div className="absolute -bottom-4 left-6 glass-card px-3 py-2 flex items-center gap-2 rounded-xl float-3 z-20">
            <Database className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold">Node.js</span>
          </div>
        </div>

        {/* Text Content */}
        <div className="max-w-3xl animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="section-label mx-auto mb-6">
            <span>{personal.availability}</span>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight mb-6">
            Hi, I'm <span className="text-gradient">{personal.name}</span>
          </h1>

          <p className="text-xl sm:text-2xl font-medium text-muted-foreground mb-6">
            {personal.title} — {personal.subtitle}
          </p>

          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            {personal.tagline}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            <button
              id="hero-view-projects"
              className="btn-primary"
              onClick={scrollToProjects}
            >
              View Projects
              <ArrowDown className="w-4 h-4" />
            </button>

            <button
              id="hero-contact"
              className="btn-outline"
              onClick={scrollToContact}
            >
              Get in Touch
              <Mail className="w-4 h-4" />
            </button>

            <a
              id="hero-cv"
              href={personal.cvUrl}
              download
              className="btn-outline border-transparent hover:border-transparent hover:bg-transparent hover:text-foreground"
            >
              <FileText className="w-4 h-4" />
              Download CV
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center justify-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                id={`hero-social-${link.label.toLowerCase()}`}
                href={link.href}
                target={link.icon !== "email" ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={link.label}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full glass-card hover:bg-primary hover:text-white transition-all duration-300 text-muted-foreground"
              >
                {iconMap[link.icon]}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
