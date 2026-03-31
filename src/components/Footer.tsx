"use client";

import { Terminal, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-neon-cyan" />
            <span className="font-mono text-xs text-muted">
              arfat<span className="text-neon-cyan">.dev</span>
            </span>
          </div>

          <p className="font-mono text-xs text-muted flex items-center gap-1.5">
            Designed & built with <Heart className="w-3 h-3 text-neon-pink" /> by Mohd Arfat
          </p>

          <span className="font-mono text-xs text-muted">
            &copy; {new Date().getFullYear()}
          </span>
        </div>
      </div>
    </footer>
  );
}
