
"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "hero", label: "Home" },
  { id: "purpose", label: "Our Purpose" },
  { id: "programs", label: "Programs" },
  { id: "impact", label: "Our Impact" },
  { id: "events", label: "Events" },
  { id: "ecosystem", label: "Ecosystem" },
  { id: "network", label: "Our Network" },
  { id: "contact", label: "Get Involved" },
];

export default function ScrollProgress() {
  const [activeSection, setActiveSection] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const currentProgress =
        scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

      setProgress(Math.min(1, Math.max(0, currentProgress)));

      const activationPoint = window.scrollY + window.innerHeight * 0.35;

      let currentSection = 0;

      sections.forEach((section, index) => {
        const element = document.getElementById(section.id);

        if (
          element &&
          element.getBoundingClientRect().top + window.scrollY <=
            activationPoint
        ) {
          currentSection = index;
        }
      });

      setActiveSection(currentSection);
    };

    updateScroll();

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const navigateToSection = (id: string) => {
    const element = document.getElementById(id);

    if (!element) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    element.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <nav
      aria-label="Homepage sections"
      className="fixed right-3 xl:right-5 top-1/2 z-50 hidden -translate-y-1/2 lg:block"
    >
      <div className="relative flex flex-col gap-4 border-l border-border/50 bg-background/75 py-5 pl-4 pr-3 shadow-lg backdrop-blur-md">
        {/* Progress track */}
        <div className="absolute bottom-7 left-[21px] top-7 w-px bg-foreground/15" />

        <div
          className="absolute left-[21px] top-7 w-px origin-top bg-[#F26A36] transition-transform duration-150"
          style={{
            height: "calc(100% - 56px)",
            transform: `scaleY(${progress})`,
          }}
        />

        
        {sections.map((section, index) => {
        const isActive = activeSection === index;
        const isCompleted = index < activeSection;

        return (
            <button
            key={section.id}
            type="button"
            onClick={() => navigateToSection(section.id)}
            aria-label={`Go to ${section.label} section`}
            aria-current={isActive ? "location" : undefined}
            className="group relative z-10 flex min-h-5 items-center gap-3 text-left"
            >
            <span
                className={`relative flex h-3 w-3 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                isActive
                    ? "scale-110 border-[#F26A36] bg-[#F26A36] shadow-[0_0_12px_rgba(242,106,54,0.5)]"
                    : isCompleted
                    ? "border-[#F26A36] bg-[#F26A36]"
                    : "border-foreground/40 bg-background group-hover:border-[#F26A36] group-hover:bg-[#F26A36]/30"
                }`}
            />

            <span
                className={`whitespace-nowrap text-[11px] font-semibold tracking-wide transition-colors duration-300 ${
                isActive || isCompleted
                    ? "text-[#F26A36]"
                    : "text-muted-foreground group-hover:text-foreground"
                }`}
            >
                {section.label}
            </span>
            </button>
        );
        })}
      </div>
    </nav>
  );
}
