import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohd Arfat A Shaikh — Senior Frontend Engineer",
  description:
    "Senior Frontend Engineer with 6+ years building React applications, experimentation platforms, analytics systems, and consumer products at Jio Platforms. Experienced in frontend architecture, performance optimization, state management, and developer tooling.",
  keywords: [
    "Senior Frontend Engineer",
    "React",
    "TypeScript",
    "TanStack Query",
    "Zustand",
    "Next.js",
    "A/B Testing",
    "Experimentation Platform",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise scanline-overlay">{children}</body>
    </html>
  );
}
