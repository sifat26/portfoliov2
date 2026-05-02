// ──────────────────────────────────────────────────────────────
//  lib/data.ts  —  Single source of truth for all portfolio content
//  Based on: https://tanvir-sifat.vercel.app/
// ──────────────────────────────────────────────────────────────

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  githubServer?: string;
  live?: string;
  featured?: boolean;
  features: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  shortName: string;
  period: string;
  type: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  degree: string;
  institute: string;
  year: string;
  status: "current" | "completed";
  gpa?: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface NavLink {
  id: string;
  label: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "facebook" | "instagram" | "twitter" | "email" | "phone";
}

// ── Navigation ────────────────────────────────────────────────
export const navLinks: NavLink[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

// ── Personal Info ─────────────────────────────────────────────
export const personal = {
  name: "Tanvir Ahmmed Sifat",
  shortName: "Sifat",
  title: "Frontend Engineer",
  subtitle: "Full-Stack Depth",
  tagline: "Building scalable web products — from pixel-perfect UIs to production-ready APIs.",
  image: "https://github.com/sifat26.png",
  bio: [
    "I'm a frontend-focused full-stack developer with hands-on experience building and deploying production web applications using Angular, React, and Next.js. I've worked in a professional setting — contributing to real products shipped on IIS Server, collaborating across API boundaries, and owning UI from component design through deployment.",
    "My technical range spans the full JavaScript ecosystem — from Tailwind-based component systems and REST API integration on the client side, to Express.js servers and MongoDB/MySQL databases on the backend. I also have academic and practical experience with Python and TensorFlow as part of my M.Sc. research focus in machine learning.",
    "I'm pursuing my M.Sc. in ICT with a research interest in applied AI and machine learning — combining engineering discipline with a drive to build things that work at scale.",
  ],
  location: "Bangladesh",
  email: "sifatict26@gmail.com",
  phone: "+880 1521 565 259",
  whatsapp: "https://wa.me/8801521565259",
  cvUrl: "/cv.pdf",
  availability: "Available for freelance & full-time roles",
  stats: [
    { value: "5+", label: "Projects Shipped" },
    { value: "1+", label: "Yr Professional Exp." },
    { value: "12+", label: "Technologies" },
  ],
};

// ── Social Links ──────────────────────────────────────────────
export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/sifat26", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/sifat26", icon: "linkedin" },
  { label: "Email", href: "mailto:sifatict26@gmail.com", icon: "email" },
  { label: "Facebook", href: "https://www.facebook.com/sifat.7847/", icon: "facebook" },
];

// ── Experience ────────────────────────────────────────────────
export const experiences: Experience[] = [
  {
    id: "utrd",
    role: "Frontend Developer",
    company: "Universal Technology Research and Development Limited",
    shortName: "UTRD Ltd.",
    period: "2024 — Present",
    type: "Full-time",
    description:
      "Built and maintained production web applications using Angular and Next.js. Led frontend UI development, integrated REST APIs, and managed deployment pipelines to IIS Server environments.",
    responsibilities: [
      "Developed responsive, component-driven UIs using Angular and Next.js",
      "Built and maintained reusable component libraries for production-grade applications",
      "Integrated RESTful APIs, managing data fetching, error states, and loading patterns",
      "Deployed and configured frontend applications on IIS Server infrastructure",
      "Collaborated directly with backend developers to align on API contracts and architecture",
    ],
    technologies: ["Angular", "Next.js", "IIS Server", "REST APIs", "TypeScript"],
  },
];

// ── Education ─────────────────────────────────────────────────
export const education: Education[] = [
  {
    id: "msc",
    degree: "M.Sc. Engineering, Information & Communication Technology",
    institute: "Mawlana Bhashani Science & Technology University",
    year: "2025 — Present",
    status: "current",
    description:
      "Graduate research program focused on advanced computing, machine learning, and applied AI. Exploring deep learning models and their practical applications.",
  },
  {
    id: "bsc",
    degree: "B.Sc. Engineering, Information & Communication Technology",
    institute: "Mawlana Bhashani Science & Technology University",
    year: "2020 — 2025",
    status: "completed",
    description:
      "Comprehensive undergraduate program covering software engineering, data structures, algorithms, databases, and web technologies.",
  },
  {
    id: "hsc",
    degree: "Higher Secondary Certificate, Science",
    institute: "Major General Mahmudul Hasan Adarsha College, Tangail",
    year: "2017 — 2019",
    status: "completed",
    gpa: "GPA 4.83 / 5.00",
    description: "Science stream — Physics, Chemistry, and Mathematics.",
  },
  {
    id: "ssc",
    degree: "Secondary School Certificate, Science",
    institute: "Adi Tangail High School, Tangail",
    year: "2017",
    status: "completed",
    gpa: "GPA 5.00 / 5.00 — Perfect Score",
    description: "Achieved a perfect GPA across all subjects.",
  },
];

// ── Projects ──────────────────────────────────────────────────
export const projects: Project[] = [
  {
    id: "blognest",
    title: "BlogNest",
    category: "Full-Stack Platform",
    description:
      "Community-driven blogging platform with rich content management. Content creators get a clean, distraction-free space to publish articles, curate reading lists, and engage with a community.",
    image: "https://i.postimg.cc/2yxXm5S4/blognestss.png",
    tags: ["React", "Node.js", "Express", "MongoDB", "Firebase"],
    github: "https://github.com/sifat26/BlogNest_Client",
    githubServer: "https://github.com/sifat26/BlogNest_Project_Server_Side",
    live: "https://blognest-d41ff.web.app/",
    featured: true,
    features: [
      "Rich-text blog creation and editing",
      "Personalized reading wishlist",
      "Nested comment system",
      "Search, filter & tag-based discovery",
      "Top 10 trending blogs algorithm",
      "Google OAuth authentication",
    ],
  },
  {
    id: "woven-earth",
    title: "Woven Earth",
    category: "E-Commerce Showcase",
    description:
      "Curated marketplace for handcrafted textile arts. A full-stack React application with MongoDB persistence and a custom item management portal for artists.",
    image: "https://i.postimg.cc/fLc8jbmM/woben.png",
    tags: ["React", "Firebase", "MongoDB", "Express", "Tailwind CSS"],
    github: "https://github.com/sifat26/Woven-earth-client",
    githubServer: "https://github.com/sifat26/Woven-earth-server",
    live: "https://art-and-craft-b1839.web.app/",
    featured: true,
    features: [
      "Dynamic homepage with rotating banner",
      "Category-based craft discovery",
      "Artist item submission portal",
      "Authenticated collection management",
      "Accessible gallery with detail pages",
      "Responsive across all screen sizes",
    ],
  },
  {
    id: "royalstays",
    title: "RoyalStays",
    category: "Hospitality Portal",
    description:
      "Property listing and exploration portal for travelers. Visually rich, filterable portal with multi-provider authentication and smooth animations.",
    image: "https://i.postimg.cc/d1VhnHTR/royal.png",
    tags: ["React", "Firebase", "Tailwind CSS", "Node.js"],
    github: "https://github.com/sifat26/A9-RoyalStays",
    live: "https://real-state-hospitality.web.app/",
    featured: false,
    features: [
      "Fully responsive across all devices",
      "Google & GitHub multi-provider auth",
      "Interactive property detail exploration",
      "Curated accommodation listings",
      "Virtual image galleries per property",
      "Smooth scroll animations",
    ],
  },
];

// ── Skills ────────────────────────────────────────────────────
export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    skills: ["React", "Next.js", "Angular", "TypeScript", "Tailwind CSS", "Bootstrap"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "MongoDB", "MySQL"],
  },
  {
    category: "Deployment",
    skills: ["Vercel", "Firebase", "IIS Server", "cPanel", "Nginx"],
  },
  {
    category: "AI / Research",
    skills: ["Python", "TensorFlow", "Machine Learning", "Deep Learning"],
  },
];
