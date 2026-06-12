"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, MapPin, Briefcase } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let gsapModule: typeof import("gsap") | null = null;
    let scrollModule: typeof import("gsap/ScrollTrigger") | null = null;

    const initGSAP = async () => {
      gsapModule = await import("gsap");
      scrollModule = await import("gsap/ScrollTrigger");
      const gsap = gsapModule.gsap;
      const ScrollTrigger = scrollModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-tag",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.3 }
      )
        .fromTo(
          ".hero-headline-word",
          { opacity: 0, y: 60, rotateX: -20 },
          { opacity: 1, y: 0, rotateX: 0, duration: 0.8, stagger: 0.12 },
          "-=0.3"
        )
        .fromTo(
          ".hero-sub",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.3"
        )
        .fromTo(
          ".hero-stats",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.2"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.5 },
          "-=0.2"
        )
        .fromTo(
          ".hero-scroll",
          { opacity: 0 },
          { opacity: 1, duration: 0.5 },
          "-=0.1"
        );

      gsap.to(".hero-aura-1", {
        x: 50,
        y: -30,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".hero-aura-2", {
        x: -40,
        y: 40,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    };

    initGSAP();
  }, []);

  const headlineWords = ["Building", "React", "Platforms", "at", "Scale"];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-pattern"
    >
      {/* Aura blobs */}
      <div className="hero-aura-1 aura aura-cyan w-[500px] h-[500px] -top-32 -left-32" />
      <div className="hero-aura-2 aura aura-purple w-[600px] h-[600px] -bottom-40 -right-40" />
      <div className="aura aura-blue w-[300px] h-[300px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Tag */}
        <div className="hero-tag inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 opacity-0">
          <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
          <span className="font-mono text-xs text-soft tracking-widest uppercase">
            Senior Frontend Engineer
          </span>
        </div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight mb-8"
          style={{ perspective: "800px" }}
        >
          {headlineWords.map((word, i) => (
            <span
              key={i}
              className={`hero-headline-word inline-block mr-4 opacity-0 ${
                i === 1 ? "text-neon-cyan glow-text" : "text-white"
              }`}
            >
              {word}
            </span>
          ))}
        </h1>

        {/* Sub */}
        <p className="hero-sub text-lg md:text-xl text-soft max-w-2xl mx-auto mb-10 opacity-0 leading-relaxed">
          6+ years building{" "}
          <span className="text-neon-cyan font-medium">React applications</span>, experimentation
          platforms, analytics systems, and consumer products at Jio Platforms — consistently
          recognized as an A+ performer for six consecutive years.
        </p>

        {/* Stats row */}
        <div className="hero-stats flex flex-wrap justify-center gap-6 md:gap-10 mb-12 opacity-0">
          {[
            { value: "6+", label: "Years Experience" },
            { value: "A+", label: "Perf. Rating × 6" },
            { value: "65%", label: "Bundle Size Cut" },
            { value: "80%+", label: "Fewer Dependencies" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-mono text-2xl md:text-3xl font-bold text-neon-cyan counter-glow">
                {stat.value}
              </div>
              <div className="text-xs text-muted font-mono mt-1 tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="hero-cta flex flex-wrap justify-center gap-4 mb-16 opacity-0">
          <a
            href="#experience"
            className="group relative px-8 py-3.5 rounded-lg font-mono text-sm font-medium text-void bg-neon-cyan hover:bg-neon-cyan/90 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              View My Work
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 rounded-lg font-mono text-sm font-medium border border-white/10 text-white hover:border-neon-cyan/40 hover:text-neon-cyan transition-all duration-300"
          >
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Mumbai, India
            </span>
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="hero-scroll opacity-0">
          <a
            href="#about"
            className="inline-flex flex-col items-center gap-2 text-muted hover:text-neon-cyan transition-colors"
          >
            <span className="font-mono text-xs tracking-widest">SCROLL</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
