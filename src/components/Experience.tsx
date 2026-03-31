"use client";

import { useEffect, useState } from "react";
import { ChevronRight, Calendar, MapPin, Award } from "lucide-react";

interface Role {
  id: string;
  title: string;
  period: string;
  location: string;
  highlights: string[];
}

const roles: Role[] = [
  {
    id: "senior-sde",
    title: "Senior Software Development Engineer",
    period: "Dec 2023 – Present",
    location: "Navi Mumbai, India",
    highlights: [
      "Architected the entire frontend for an internal A/B testing and personalization platform — a zero-to-one product now serving 3+ product teams across Jio's ecosystem, handling experiment configuration, audience segmentation, analytics dashboards, and admin workflows.",
      "Built a self-serve analytics dashboard suite (date-range filters, KPI cards, trend charts, behavioral breakdowns) that eliminated ~65% of ad-hoc data requests from product and growth teams — turning days of back-and-forth into minutes of self-service insight.",
      "Designed a Zustand-based state architecture with selective subscriptions and aggressive memoization — reducing unnecessary re-renders on large data grids by ~40% and transforming scroll/filter responsiveness from sluggish to instant.",
      "Drove frontend quality culture: structured code reviews and hands-on mentorship cut average PR revision rounds from 4 to 2 across three engineers over six months.",
    ],
  },
  {
    id: "sde",
    title: "Software Development Engineer",
    period: "Sep 2020 – Nov 2023",
    location: "Navi Mumbai, India",
    highlights: [
      "Delivered end-to-end React + TypeScript features across 5+ product modules — from Figma handoff through API integration, error states, and cross-browser validation — independently and at production quality.",
      "Created a shared component library of 12 reusable React components adopted across 6+ modules, compressing per-feature UI scaffolding from ~3 days to 1 day — a 3x acceleration in delivery velocity.",
      "Executed a systematic migration of 10+ class-based components to functional React with hooks — shrinking average file size by ~30% and eliminating prop-drilling in two of the most complex views in the platform.",
    ],
  },
  {
    id: "get",
    title: "Graduate Engineer Trainee",
    period: "Aug 2019 – Aug 2020",
    location: "Navi Mumbai, India",
    highlights: [
      "Contributed to frontend development on JioMart and MyJio — consumer-facing platforms serving tens of millions of active users, where every change shipped at massive scale.",
      "Surfaced 4 blockers and 22 critical defects across testing cycles, directly improving release stability and earning trust as a reliable quality gate in the team's shipping pipeline.",
    ],
  },
];

export default function Experience() {
  const [activeRole, setActiveRole] = useState(roles[0].id);
  const [typedLines, setTypedLines] = useState<number[]>([]);
  const current = roles.find((r) => r.id === activeRole)!;

  useEffect(() => {
    setTypedLines([]);
    const timers: NodeJS.Timeout[] = [];
    current.highlights.forEach((_, i) => {
      timers.push(
        setTimeout(() => {
          setTypedLines((prev) => [...prev, i]);
        }, 200 + i * 300)
      );
    });
    return () => timers.forEach(clearTimeout);
  }, [activeRole, current.highlights]);

  useEffect(() => {
    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo(
        ".exp-heading",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: { trigger: "#experience", start: "top 80%" },
        }
      );

      gsap.fromTo(
        ".exp-terminal",
        { opacity: 0, y: 50, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          scrollTrigger: { trigger: ".exp-terminal", start: "top 85%" },
        }
      );
    };
    init();
  }, []);

  return (
    <section id="experience" className="relative py-32 overflow-hidden">
      <div className="aura aura-cyan w-[500px] h-[500px] -left-60 top-40 opacity-15" />
      <div className="aura aura-blue w-[300px] h-[300px] right-20 bottom-20 opacity-15" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="exp-heading mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-neon-cyan/50" />
            <span className="font-mono text-xs text-neon-cyan tracking-[0.3em] uppercase">
              Experience
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            6 years at Jio Platforms
          </h2>
          <p className="text-lg text-soft max-w-2xl">
            From graduate trainee to senior engineer — building at scale, shipping to millions,
            and raising the bar for frontend quality.
          </p>
        </div>

        <div className="exp-terminal glass rounded-2xl overflow-hidden glow-border">
          {/* Terminal Header */}
          <div className="flex items-center gap-2 px-6 py-4 border-b border-white/5 bg-carbon/50">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <span className="font-mono text-xs text-muted ml-4">
              arfat@jio-platforms ~ /career
            </span>
          </div>

          <div className="flex flex-col md:flex-row">
            {/* Sidebar tabs */}
            <div className="md:w-64 border-b md:border-b-0 md:border-r border-white/5 p-4 flex md:flex-col gap-2 overflow-x-auto">
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setActiveRole(role.id)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg font-mono text-xs whitespace-nowrap transition-all duration-300 text-left ${
                    activeRole === role.id
                      ? "bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20"
                      : "text-soft hover:text-white hover:bg-white/5"
                  }`}
                >
                  <ChevronRight
                    className={`w-3 h-3 transition-transform ${
                      activeRole === role.id ? "rotate-90" : ""
                    }`}
                  />
                  {role.id === "senior-sde"
                    ? "Senior SDE"
                    : role.id === "sde"
                    ? "SDE"
                    : "GET"}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="flex-1 p-6 md:p-8">
              <div className="mb-6">
                <h3 className="text-xl md:text-2xl font-semibold text-white mb-3">
                  {current.title}
                </h3>
                <div className="flex flex-wrap gap-4 text-sm">
                  <span className="flex items-center gap-1.5 text-neon-cyan font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    {current.period}
                  </span>
                  <span className="flex items-center gap-1.5 text-soft font-mono">
                    <MapPin className="w-3.5 h-3.5" />
                    {current.location}
                  </span>
                  <span className="flex items-center gap-1.5 text-neon-green font-mono">
                    <Award className="w-3.5 h-3.5" />
                    Jio Platforms Limited
                  </span>
                </div>
              </div>

              <div className="space-y-4 font-mono text-sm">
                <div className="text-muted">
                  <span className="text-neon-cyan">$</span> cat achievements.log
                </div>
                {current.highlights.map((highlight, i) => (
                  <div
                    key={i}
                    className={`flex gap-3 transition-all duration-500 ${
                      typedLines.includes(i)
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-2"
                    }`}
                  >
                    <span className="text-neon-green mt-0.5 shrink-0">→</span>
                    <p className="text-soft leading-relaxed">{highlight}</p>
                  </div>
                ))}
                <div
                  className={`transition-all duration-500 ${
                    typedLines.length === current.highlights.length
                      ? "opacity-100"
                      : "opacity-0"
                  }`}
                >
                  <span className="text-neon-cyan">$</span>
                  <span className="terminal-cursor" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
