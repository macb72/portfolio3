"use client";

import { useEffect } from "react";
import {
  FlaskConical,
  BarChart3,
  Component,
  Chrome,
  Layout,
  Star,
} from "lucide-react";

const projects = [
  {
    icon: FlaskConical,
    title: "A/B Testing Platform",
    tag: "Platform Architecture",
    description:
      "Zero-to-one internal product serving 3+ Jio product teams. Full experiment lifecycle — configuration, audience segmentation, analytics dashboards, and admin workflows — built as a unified frontend surface.",
    metrics: ["3+ teams served", "Full experiment lifecycle", "Self-serve platform"],
    gradient: "from-neon-cyan/20 to-neon-blue/10",
    borderColor: "border-neon-cyan/20",
    accentColor: "text-neon-cyan",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard Suite",
    tag: "Data Visualization",
    description:
      "Self-serve analytics with dynamic date-range filters, KPI cards, trend charts, and behavioral breakdowns. Transformed how product and growth teams interact with experiment data — from days of waiting to minutes of discovery.",
    metrics: ["~65% fewer data requests", "Self-serve analysis", "Real-time KPIs"],
    gradient: "from-neon-purple/20 to-neon-pink/10",
    borderColor: "border-neon-purple/20",
    accentColor: "text-neon-purple",
  },
  {
    icon: Chrome,
    title: "WYSIWYG Chrome Extension",
    tag: "Developer Tools",
    description:
      "A visual A/B test authoring tool that replaced 30 minutes of manual DOM scripting with a 5-minute drag-and-drop workflow. Democratized experiment creation — non-engineers now launch tests independently.",
    metrics: ["6x faster setup", "Zero-code authoring", "Non-engineer friendly"],
    gradient: "from-neon-green/20 to-neon-cyan/10",
    borderColor: "border-neon-green/20",
    accentColor: "text-neon-green",
  },
  {
    icon: Component,
    title: "Shared Component Library",
    tag: "Design Systems",
    description:
      "12 battle-tested React components adopted across 6+ product modules. Standardized the UI vocabulary of the platform, compressing feature scaffolding from ~3 days to 1 day per feature.",
    metrics: ["12 components", "6+ modules", "3x faster scaffolding"],
    gradient: "from-neon-blue/20 to-neon-purple/10",
    borderColor: "border-neon-blue/20",
    accentColor: "text-neon-blue",
  },
  {
    icon: Layout,
    title: "Design System Migration",
    tag: "Legacy Modernization",
    description:
      "Led migration of 30+ legacy screens to the organization's unified design system. Eliminated ~60% of one-off CSS overrides and collapsed design review from 4-5 rounds to 1-2 per feature.",
    metrics: ["30+ screens", "60% CSS reduction", "75% fewer reviews"],
    gradient: "from-neon-pink/20 to-neon-purple/10",
    borderColor: "border-neon-pink/20",
    accentColor: "text-neon-pink",
  },
  {
    icon: Star,
    title: "JioMart & MyJio",
    tag: "Consumer Scale",
    description:
      "Frontend contributions to two of India's largest consumer platforms — an e-commerce app and a utility super-app — serving tens of millions of active users daily. Learned what it means to ship at true scale.",
    metrics: ["Tens of millions of users", "E-commerce + Utility", "Production-grade QA"],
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
            Products and systems I&apos;ve built or significantly shaped — each one a story of
            impact measured in metrics, not just features.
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
