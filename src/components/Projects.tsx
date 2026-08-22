"use client";

import { useEffect } from "react";
import {
  FlaskConical,
  BarChart3,
  Component,
  Chrome,
  Layout,
  Star,
  RefreshCw,
  Network,
  Bot,
} from "lucide-react";

const projects = [
  {
    icon: FlaskConical,
    title: "A/B Testing Platform",
    tag: "Platform Architecture",
    description:
      "Architected the frontend for an internal A/B testing and personalization platform — experiment configuration, audience targeting, analytics dashboards, and admin workflows serving multiple product teams.",
    metrics: ["Multi-team platform", "Experiment lifecycle", "Admin workflows"],
    gradient: "from-neon-cyan/20 to-neon-blue/10",
    borderColor: "border-neon-cyan/20",
    accentColor: "text-neon-cyan",
  },
  {
    icon: RefreshCw,
    title: "Platform Modernization",
    tag: "Legacy Modernization",
    description:
      "Led migration from React 16, JavaScript, Redux, and Webpack to React 19, TypeScript, TanStack Query, Zustand, and Vite — reducing bundle size by 65% and runtime dependencies by 80%+.",
    metrics: ["React 19 + TypeScript", "65% bundle reduction", "TanStack Query + Zustand"],
    gradient: "from-neon-purple/20 to-neon-pink/10",
    borderColor: "border-neon-purple/20",
    accentColor: "text-neon-purple",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard Suite",
    tag: "Data Visualization",
    description:
      "Self-service analytics dashboards that reduced ad-hoc reporting requests from product and growth teams by approximately 65%, turning days of back-and-forth into minutes of self-service insight.",
    metrics: ["~65% fewer requests", "Self-serve analysis", "Growth team enablement"],
    gradient: "from-neon-blue/20 to-neon-cyan/10",
    borderColor: "border-neon-blue/20",
    accentColor: "text-neon-blue",
  },
  {
    icon: Network,
    title: "Centralized API Layer",
    tag: "Infrastructure",
    description:
      "Built a centralized API layer with typed contracts, retry mechanisms, request tracing, and standardized error handling — the shared foundation used across the entire experimentation platform.",
    metrics: ["Typed contracts", "Request tracing", "Standardized errors"],
    gradient: "from-neon-green/20 to-neon-cyan/10",
    borderColor: "border-neon-green/20",
    accentColor: "text-neon-green",
  },
  {
    icon: Chrome,
    title: "Visual Experiment Authoring",
    tag: "Developer Tools",
    description:
      "Chrome extension for visual experiment authoring that reduced setup time from approximately 30 minutes to under 5 minutes — democratizing experiment creation across teams.",
    metrics: ["30 min → 5 min", "Visual authoring", "Chrome extension"],
    gradient: "from-neon-pink/20 to-neon-purple/10",
    borderColor: "border-neon-pink/20",
    accentColor: "text-neon-pink",
  },
  {
    icon: Bot,
    title: "LLM-Powered Workflows",
    tag: "AI Integration",
    description:
      "Integrated LLM-powered chat capabilities and backend services into internal productivity tools to automate platform workflows and improve engineering efficiency.",
    metrics: ["LLM chat interfaces", "Workflow automation", "Engineering productivity"],
    gradient: "from-neon-cyan/20 to-neon-purple/10",
    borderColor: "border-neon-cyan/20",
    accentColor: "text-neon-cyan",
  },
  {
    icon: Component,
    title: "Shared Component Library",
    tag: "Design Systems",
    description:
      "Reusable component library adopted across 6+ modules, reducing feature development effort and improving code reuse across the platform.",
    metrics: ["6+ modules", "Code reuse", "Faster delivery"],
    gradient: "from-neon-blue/20 to-neon-purple/10",
    borderColor: "border-neon-blue/20",
    accentColor: "text-neon-blue",
  },
  {
    icon: Layout,
    title: "Design System Migration",
    tag: "UI Consistency",
    description:
      "Migrated 30+ legacy screens to a centralized design system, reducing custom CSS overrides by approximately 60% and improving UI consistency across modules.",
    metrics: ["30+ screens", "60% CSS reduction", "Unified design system"],
    gradient: "from-neon-green/20 to-neon-blue/10",
    borderColor: "border-neon-green/20",
    accentColor: "text-neon-green",
  },
  {
    icon: Star,
    title: "MyJio & JioMart",
    tag: "Consumer Scale",
    description:
      "Frontend development for MyJio and JioMart — consumer applications used by millions of customers. Feature implementation, testing, bug fixes, and production releases at true scale.",
    metrics: ["Millions of users", "E-commerce + Utility", "Production releases"],
    gradient: "from-neon-cyan/20 to-neon-green/10",
    borderColor: "border-neon-cyan/20",
    accentColor: "text-neon-cyan",
  },
];

export default function Projects() {
  useEffect(() => {
    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo(
        ".proj-heading",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: "#projects", start: "top 80%" },
        }
      );

      gsap.fromTo(
        ".proj-card",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          scrollTrigger: { trigger: ".proj-grid", start: "top 85%" },
        }
      );
    };
    init();
  }, []);

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="aura aura-purple w-[500px] h-[500px] -right-60 top-1/3 opacity-15" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="proj-heading mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-neon-cyan/50" />
            <span className="font-mono text-xs text-neon-cyan tracking-[0.3em] uppercase">
              Projects
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Selected contributions
          </h2>
          <p className="text-lg text-soft max-w-2xl">
            Products and systems I&apos;ve built or significantly shaped at Jio Platforms — from
            experimentation platforms to consumer apps serving millions.
          </p>
        </div>

        <div className="proj-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <div
                key={project.title}
                className={`proj-card group glass rounded-2xl p-7 border ${project.borderColor} hover:glow-border transition-all duration-500 relative overflow-hidden`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center bg-white/5 border border-white/10`}
                    >
                      <Icon className={`w-5 h-5 ${project.accentColor}`} />
                    </div>
                    <span
                      className={`font-mono text-[10px] tracking-wider uppercase ${project.accentColor} bg-white/5 px-2.5 py-1 rounded-full`}
                    >
                      {project.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-neon-cyan transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-soft text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="font-mono text-[11px] text-muted bg-white/5 px-2.5 py-1 rounded-md border border-white/5"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
