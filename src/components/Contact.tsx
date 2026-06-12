"use client";

import { useEffect } from "react";
import { Mail, Linkedin, Github, MapPin, Send, ExternalLink, Phone } from "lucide-react";

const links = [
  {
    icon: Mail,
    label: "shaikharafad72@gmail.com",
    href: "mailto:shaikharafad72@gmail.com",
    iconClass: "text-neon-cyan",
  },
  {
    icon: Phone,
    label: "+91 9372755296",
    href: "tel:+919372755296",
    iconClass: "text-neon-green",
  },
  {
    icon: Linkedin,
    label: "linkedin.com/in/mohd-arfat-shaikh",
    href: "https://linkedin.com/in/mohd-arfat-shaikh/",
    iconClass: "text-neon-blue",
  },
  {
    icon: Github,
    label: "github.com/macb72",
    href: "https://github.com/macb72",
    iconClass: "text-neon-purple",
  },
];

export default function Contact() {
  useEffect(() => {
    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo(
        ".contact-content",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          scrollTrigger: { trigger: "#contact", start: "top 80%" },
        }
      );
    };
    init();
  }, []);

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="aura aura-cyan w-[600px] h-[600px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10" />

      <div className="max-w-4xl mx-auto px-6">
        <div className="contact-content text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-neon-cyan/50" />
            <span className="font-mono text-xs text-neon-cyan tracking-[0.3em] uppercase">
              Contact
            </span>
            <div className="h-px w-12 bg-neon-cyan/50" />
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Let&apos;s build something{" "}
            <span className="text-neon-cyan glow-text">remarkable</span>
          </h2>

          <p className="text-lg text-soft max-w-xl mx-auto mb-12 leading-relaxed">
            Open to discussing frontend architecture, experimentation platforms, performance
            optimization, or new opportunities in Mumbai and beyond.
          </p>

          {/* Contact cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group glass rounded-xl p-5 hover:glow-border transition-all duration-500 flex flex-col items-center gap-3"
                >
                  <Icon className={`w-6 h-6 ${link.iconClass} group-hover:scale-110 transition-transform`} />
                  <span className="text-sm text-soft group-hover:text-white transition-colors font-mono break-all">
                    {link.label.length > 28 ? link.label.slice(0, 28) + "..." : link.label}
                  </span>
                  {link.href.startsWith("http") && (
                    <ExternalLink className="w-3.5 h-3.5 text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </a>
              );
            })}
          </div>

          {/* CTA button */}
          <a
            href="mailto:shaikharafad72@gmail.com"
            className="group inline-flex items-center gap-3 px-10 py-4 rounded-xl font-mono text-sm font-medium text-void bg-neon-cyan hover:bg-neon-cyan/90 transition-all duration-300 relative overflow-hidden"
          >
            <Send className="w-4 h-4" />
            <span className="relative z-10">Say Hello</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>

          <div className="mt-8 flex items-center justify-center gap-2 text-muted">
            <MapPin className="w-4 h-4" />
            <span className="font-mono text-sm">Mumbai, India</span>
          </div>
        </div>
      </div>
    </section>
  );
}
