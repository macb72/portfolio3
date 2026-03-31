"use client";

import { useEffect } from "react";
import { Code2, Layers, Zap, Users } from "lucide-react";

const pillars = [
  {
    icon: Code2,
    title: "Architecture-First",
    description:
      "I design component systems and state layers before writing a single line of UI code. Zustand stores with selective subscriptions, shared component libraries, and pixel-perfect design system implementations — built to scale across teams.",
    iconBoxClass: "bg-neon-cyan/10 border-neon-cyan/20",
    iconClass: "text-neon-cyan",
  },
  {
    icon: Zap,
    title: "Performance Obsessed",
    description:
      "From eliminating ~40% unnecessary re-renders on data grids to profiling rendering bottlenecks in high-traffic consumer apps — I treat every millisecond as user trust earned or lost.",
    iconBoxClass: "bg-neon-green/10 border-neon-green/20",
    iconClass: "text-neon-green",
  },
  {
    icon: Layers,
    title: "Full Surface Ownership",
    description:
      "Figma handoff to production deployment — API integration, error boundaries, cross-browser validation, accessibility. I own the entire frontend surface end-to-end, independently.",
    iconBoxClass: "bg-neon-purple/10 border-neon-purple/20",
    iconClass: "text-neon-purple",
  },
  {
    icon: Users,
    title: "Team Multiplier",
    description:
      "Structured code reviews that cut PR revision rounds in half. A shared component library adopted across 6+ modules. Mentoring engineers to ship faster with fewer defects. My impact multiplies through the team.",
    iconBoxClass: "bg-neon-blue/10 border-neon-blue/20",
    iconClass: "text-neon-blue",
  },
];

export default function About() {
  useEffect(() => {
    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo(
        ".about-heading",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: "#about",
            start: "top 80%",
          },
        }
      );

      gsap.fromTo(
        ".about-card",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".about-grid",
            start: "top 80%",
          },
        }
      );
    };
    init();
  }, []);

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="aura aura-purple w-[400px] h-[400px] top-20 -right-40 opacity-20" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="about-heading mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-neon-cyan/50" />
            <span className="font-mono text-xs text-neon-cyan tracking-[0.3em] uppercase">
              About
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Engineering philosophy
          </h2>
          <p className="text-lg text-soft max-w-3xl leading-relaxed">
            I&apos;m a Senior Frontend Engineer at Jio Platforms with a deep focus on building
            production systems that don&apos;t just work — they{" "}
            <span className="text-neon-cyan">scale reliably</span>,{" "}
            <span className="text-neon-purple">perform under pressure</span>, and{" "}
            <span className="text-neon-green">empower the teams around them</span>. Here&apos;s
            how I think about the craft.
          </p>
        </div>

        <div className="about-grid grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="about-card group glass rounded-2xl p-8 hover:glow-border transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-glow-cyan to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${pillar.iconBoxClass} border`}
                  >
                    <Icon className={`w-6 h-6 ${pillar.iconClass}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-soft leading-relaxed text-[15px]">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
