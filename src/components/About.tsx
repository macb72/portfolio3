"use client";

import { useEffect } from "react";
import { Code2, Layers, Zap, Users, GraduationCap } from "lucide-react";

const pillars = [
  {
    icon: Code2,
    title: "Platform Modernization",
    description:
      "Led the modernization of an enterprise experimentation platform from React 16, JavaScript, Redux, and Webpack to React 19, TypeScript, TanStack Query, Zustand, and Vite — improving maintainability, scalability, and developer experience.",
    iconBoxClass: "bg-neon-cyan/10 border-neon-cyan/20",
    iconClass: "text-neon-cyan",
  },
  {
    icon: Zap,
    title: "Performance & Scale",
    description:
      "Reduced production bundle size by 65% and runtime dependencies by more than 80% through code splitting, dependency rationalization, and build optimization. Designed state-management patterns for data-intensive modules that improve rendering performance and UI responsiveness.",
    iconBoxClass: "bg-neon-green/10 border-neon-green/20",
    iconClass: "text-neon-green",
  },
  {
    icon: Layers,
    title: "Experimentation & Analytics",
    description:
      "Architected the frontend for an internal A/B testing and personalization platform — experiment configuration, audience targeting, analytics dashboards, and admin workflows. Built self-service analytics that cut ad-hoc reporting requests by approximately 65%.",
    iconBoxClass: "bg-neon-purple/10 border-neon-purple/20",
    iconClass: "text-neon-purple",
  },
  {
    icon: Users,
    title: "Quality & Leadership",
    description:
      "Led frontend quality initiatives through code reviews, mentorship, and engineering best practices. Built reusable component libraries adopted across 6+ modules and actively participate in Agile ceremonies including sprint planning and backlog refinement.",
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

      gsap.fromTo(
        ".about-education",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          scrollTrigger: {
            trigger: ".about-education",
            start: "top 90%",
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
            Professional summary
          </h2>
          <p className="text-lg text-soft max-w-3xl leading-relaxed">
            I&apos;m a Senior Frontend Engineer at Jio Platforms with 6+ years of experience
            building React applications, experimentation platforms, analytics systems, and consumer
            products. I specialize in{" "}
            <span className="text-neon-cyan">frontend architecture</span>,{" "}
            <span className="text-neon-purple">performance optimization</span>,{" "}
            <span className="text-neon-green">state management</span>, and developer tooling —
            shipping systems that scale reliably and empower the teams around them.
          </p>
        </div>

        <div className="about-grid grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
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

        <div className="about-education glass rounded-2xl p-8 hover:glow-border transition-all duration-500">
          <div className="flex items-start gap-5">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-neon-cyan/10 border border-neon-cyan/20 shrink-0">
              <GraduationCap className="w-6 h-6 text-neon-cyan" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">
                Bachelor of Engineering, Computer Engineering
              </h3>
              <p className="text-soft text-[15px] mb-2">
                University of Mumbai — Mumbai, India
              </p>
              <span className="font-mono text-xs text-neon-cyan tracking-wider">
                Graduated 2019
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
