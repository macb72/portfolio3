"use client";

import { useEffect, useRef } from "react";

interface SkillGroup {
  category: string;
  accent: string;
  skills: { name: string; level: number }[];
}

const skillGroups: SkillGroup[] = [
  {
    category: "Core Expertise",
    accent: "neon-cyan",
    skills: [
      { name: "JavaScript (ES6+)", level: 95 },
      { name: "TypeScript", level: 85 },
      { name: "ReactJS", level: 95 },
      { name: "React Hooks", level: 95 },
      { name: "Next.js (SSR/SSG)", level: 75 },
    ],
  },
  {
    category: "State & Architecture",
    accent: "neon-purple",
    skills: [
      { name: "Redux", level: 90 },
      { name: "Zustand", level: 85 },
      { name: "Component Architecture", level: 90 },
      { name: "Design Systems", level: 85 },
      { name: "State Management", level: 92 },
    ],
  },
  {
    category: "Styling & UI",
    accent: "neon-green",
    skills: [
      { name: "HTML5 / CSS3", level: 95 },
      { name: "Sass / PostCSS", level: 85 },
      { name: "Pixel-Perfect UI", level: 90 },
      { name: "WCAG Accessibility", level: 80 },
      { name: "Responsive Design", level: 92 },
    ],
  },
  {
    category: "Performance & Testing",
    accent: "neon-blue",
    skills: [
      { name: "Browser Profiling", level: 80 },
      { name: "Render Optimization", level: 85 },
      { name: "Jest", level: 80 },
      { name: "React Testing Library", level: 78 },
      { name: "Cypress", level: 72 },
    ],
  },
  {
    category: "Tools & Integration",
    accent: "neon-pink",
    skills: [
      { name: "RESTful APIs", level: 90 },
      { name: "Git", level: 90 },
      { name: "Vite / Webpack", level: 82 },
      { name: "CI/CD & Azure DevOps", level: 75 },
      { name: "Chrome Extension APIs", level: 78 },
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
            Technical arsenal
          </h2>
          <p className="text-lg text-soft max-w-2xl">
            The tools and technologies I reach for daily — refined through 6+ years of building
            production systems at scale.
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
