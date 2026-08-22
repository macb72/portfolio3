"use client";

import { useState, useEffect } from "react";
import { Menu, X, Terminal } from "lucide-react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const resumeLinks = [
  {
    label: "Resume",
    href: `${basePath}/Mohd_Arfat_Resume_Local.pdf`,
  },
  {
    label: "GCC Resume",
    href: `${basePath}/Mohd_Arfat_Resume_Gulf.pdf`,
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "glass-strong py-3" : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <Terminal className="w-5 h-5 text-neon-cyan group-hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.6)] transition-all" />
          <span className="font-mono text-sm font-semibold tracking-wider text-white">
            arfat<span className="text-neon-cyan">.dev</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-soft hover:text-neon-cyan transition-colors duration-300 font-mono tracking-wide"
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-2">
            {resumeLinks.map((resume) => (
              <a
                key={resume.href}
                href={resume.href}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="text-sm font-mono px-3 py-2 rounded border border-neon-cyan/30 text-neon-cyan hover:bg-neon-cyan/10 hover:border-neon-cyan/60 transition-all duration-300"
              >
                {resume.label}
              </a>
            ))}
          </div>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden glass-strong mt-2 mx-4 rounded-xl p-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-soft hover:text-neon-cyan transition-colors font-mono text-sm tracking-wide"
            >
              {link.label}
            </a>
          ))}
          {resumeLinks.map((resume) => (
            <a
              key={resume.href}
              href={resume.href}
              target="_blank"
              rel="noopener noreferrer"
              download
              onClick={() => setMobileOpen(false)}
              className="text-neon-cyan hover:text-neon-cyan/80 transition-colors font-mono text-sm tracking-wide"
            >
              {resume.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
