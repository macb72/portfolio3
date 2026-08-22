"use client";

import { useEffect, useRef } from "react";

interface SkillGroup {
  category: string;
  accent: string;
  skills: { name: string; level: number }[];
}

const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    accent: "neon-cyan",
    skills: [
      { name: "TypeScript", level: 78 },
      { name: "JavaScript (ES6+)", level: 95 },
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 92 },
    ],
  },
  {
    category: "Frontend",
    accent: "neon-purple",
    skills: [
      { name: "React (React 19)", level: 95 },
      { name: "TanStack Query", level: 88 },
      { name: "Zustand", level: 88 },
      { name: "Redux", level: 90 },
      { name: "React Router", level: 85 },
    ],
  },
  {
    category: "Testing",
    accent: "neon-green",
    skills: [
      { name: "Vitest", level: 82 },
      { name: "React Testing Library", level: 85 },
      { name: "Playwright", level: 78 },
      { name: "Jest", level: 82 },
      { name: "Cypress", level: 75 },
      { name: "TDD", level: 80 },
    ],
  },
  {
    category: "Tools",
    accent: "neon-blue",
    skills: [
      { name: "Vite", level: 88 },
      { name: "Webpack", level: 82 },
      { name: "Git", level: 92 },
      { name: "Docker", level: 72 },
      { name: "Azure DevOps", level: 78 },
      { name: "REST APIs", level: 90 },
      { name: "CI/CD", level: 80 },
      { name: "Claude Code", level: 78 },
      { name: "Figma", level: 80 },
    ],
  },
  {
    category: "Architecture",
    accent: "neon-pink",
    skills: [
      { name: "State Management", level: 92 },
      { name: "Component Architecture", level: 92 },
      { name: "Design Systems", level: 88 },
      { name: "RBAC", level: 82 },
      { name: "API Architecture", level: 88 },
    ],
  },
  {
    category: "Performance",
    accent: "neon-cyan",
    skills: [
      { name: "Code Splitting", level: 88 },
      { name: "Lazy Loading", level: 85 },
      { name: "Bundle Optimization", level: 90 },
      { name: "Accessibility (WCAG)", level: 82 },
      { name: "Responsive Design", level: 92 },
    ],
  },
];

const accentColorMap: Record<string, string> = {
  "neon-cyan": "#00f0ff",
  "neon-purple": "#a855f7",
  "neon-green": "#00ff88",
  "neon-blue": "#4d7cff",
  "neon-pink": "#ff4daf",
};

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo(
        ".skills-heading",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: "#skills", start: "top 80%" },
        }
      );

      gsap.fromTo(
        ".skill-group",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: { trigger: ".skills-grid", start: "top 85%" },
        }
      );

      const bars = document.querySelectorAll(".skill-bar-fill");
      bars.forEach((bar) => {
        const target = bar.getAttribute("data-level") || "0";
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: `${target}%`,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: bar,
              start: "top 90%",
            },
          }
        );
      });
    };
    init();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="relative py-32 overflow-hidden">
      <div className="aura aura-blue w-[400px] h-[400px] -left-40 bottom-20 opacity-15" />
      <div className="aura aura-cyan w-[300px] h-[300px] right-10 top-40 opacity-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="skills-heading mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-neon-cyan/50" />
            <span className="font-mono text-xs text-neon-cyan tracking-[0.3em] uppercase">
              Skills
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical skills
          </h2>
          <p className="text-lg text-soft max-w-2xl">
            Languages, frameworks, and tools for building scalable React applications in
            fast-paced Agile environments.
          </p>
        </div>

        <div className="skills-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="skill-group glass rounded-2xl p-6 hover:glow-border transition-all duration-500"
            >
              <h3
                className={`font-mono text-sm font-semibold tracking-wider mb-6`}
                style={{ color: accentColorMap[group.accent] }}
              >
                {group.category}
              </h3>
              <div className="space-y-4">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm text-soft">{skill.name}</span>
                      <span className="font-mono text-xs text-muted">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="skill-bar-fill h-full rounded-full"
                        data-level={skill.level}
                        style={{
                          background: `linear-gradient(90deg, ${accentColorMap[group.accent]}cc, ${accentColorMap[group.accent]}40)`,
                          boxShadow: `0 0 10px ${accentColorMap[group.accent]}40`,
                          width: "0%",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
