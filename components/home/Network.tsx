
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Pause, Play } from "lucide-react";

export interface Speaker {
  name: string;
  designation: string;
  image: string;
}

export const featuredSpeakers: Speaker[] = [
  {
    name: "Dr. Arvind A R",
    designation: "Deputy General Manager, Ashok Leyland Limited",
    image: "/inspirational-speakers/Arvind AR.jpg",
  },
  {
    name: "Mr. Palaniappan Narayanan",
    designation: "Co-Founder & CEO at Mocero Health Solutions, Chennai",
    image: "/inspirational-speakers/Palaniappan.jpg",
  },
  {
    name: "Mr. Shri Sivarajah Ramanathan",
    designation: "Mission Director of Tamil Nadu Startup and Innovation Mission",
    image: "/inspirational-speakers/Shivarajah.jpg",
  },
  {
    name: "Nithin Alexander",
    designation: "Founder, Entrepreneurs of Madras",
    image: "/inspirational-speakers/Nithin.jpg",
  },
  {
    name: "Mr. Ajay Prasath G A",
    designation: "Founder & CEO, Loopmans Automation Pvt Ltd.",
    image: "/inspirational-speakers/Ajay.jpg",
  },
  {
    name: "Mr. Sarabesh Sriram",
    designation: "Founder & Partner, Stacia Corp",
    image: "/inspirational-speakers/Sarabesh.jpg",
  },
  {
    name: "Mr. Deepak Kumar",
    designation: "Founder of ScrollMe, Habitate.io, and C3",
    image: "/inspirational-speakers/Deepak kumar.jpg",
  },
  {
    name: "T. G. Ramakrishnan",
    designation: "Founder of TGR Tex",
    image: "/inspirational-speakers/Ramakrishan.jpg",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Network() {
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const prefersReducedMotion = shouldReduceMotion === true;

  const isPaused =
    isManuallyPaused ||
    isHovered ||
    isFocused ||
    prefersReducedMotion;

  const duplicatedSpeakers = [...featuredSpeakers, ...featuredSpeakers];

  return (
    <section className="relative isolate overflow-hidden border-t border-border bg-background py-[var(--section-space)] text-foreground transition-colors duration-300">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-[var(--color-blue)]/[0.055] blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-[360px] w-[360px] rounded-full bg-[var(--color-orange)]/[0.045] blur-[130px]"
      />

      <div className="editorial-container relative">
        {/* Section heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.8,
            ease,
          }}
          className="mb-12 flex flex-col justify-between gap-7 md:mb-16 md:flex-row md:items-end"
        >
          <div className="max-w-3xl">
            <div className="section-eyebrow mb-5 flex items-center gap-3">
              <motion.span
                initial={prefersReducedMotion ? false : { width: 0 }}
                whileInView={{ width: 32 }}
                viewport={{ once: true }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.8,
                  ease,
                }}
                className="h-[2px] bg-[var(--color-orange)]"
              />
              Founder & Industry Network
            </div>

            <h2 className="heading-xl">
              Learn From
              <br />
              People Who{" "}
              <span className="relative inline-block text-[var(--color-orange)]">
                Build.
                <motion.span
                  aria-hidden="true"
                  initial={prefersReducedMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.8,
                    delay: prefersReducedMotion ? 0 : 0.2,
                    ease,
                  }}
                  className="absolute -bottom-1 left-0 h-[3px] w-full origin-left bg-[var(--color-orange)]"
                />
              </span>
            </h2>
          </div>

          <div className="max-w-md md:pb-1">
            <p className="body-copy text-muted-foreground">
              The people behind ideas, businesses, and innovation. Meet some
              of the founders, industry leaders, and ecosystem builders who
              have engaged with the SVCE E-Cell community.
            </p>

            <div className="mt-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-blue)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-blue)] opacity-30" />
                <span className="relative h-2 w-2 rounded-full bg-[var(--color-blue)]" />
              </span>
              Learning beyond the classroom
            </div>
          </div>
        </motion.div>

        {/* Speaker showcase */}
        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={(event) => {
            if (
              !event.currentTarget.contains(
                event.relatedTarget as Node | null
              )
            ) {
              setIsFocused(false);
            }
          }}
          aria-label="Speakers and industry connections"
        >
          {/* Edge fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-background to-transparent sm:w-16"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-background to-transparent sm:w-16"
          />

          <div
            className="speaker-marquee-track flex w-max gap-5 py-4"
            aria-live="off"
          >
            {duplicatedSpeakers.map((speaker, index) => {
              const isDuplicate = index >= featuredSpeakers.length;

              return (
                <motion.article
                  key={`${speaker.name}-${index}`}
                  aria-hidden={isDuplicate}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 24 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.65,
                    delay: prefersReducedMotion
                      ? 0
                      : (index % featuredSpeakers.length) * 0.07,
                    ease,
                  }}
                  className="group relative flex w-[min(calc(100vw-3rem),19rem)] shrink-0 flex-col overflow-hidden border border-border bg-card transition-all duration-500 hover:-translate-y-2 hover:border-[var(--color-orange)]/50 hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] sm:w-[20rem]"
                >
                  {/* Speaker image */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                    <Image
                      src={speaker.image}
                      alt={isDuplicate ? "" : speaker.name}
                      fill
                      sizes="(max-width: 640px) 80vw, 320px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100"
                    />

                    {/* Image corner accent */}
                    <div
                      aria-hidden="true"
                      className="absolute right-4 top-4 h-8 w-8 border-r border-t border-white/60 transition-all duration-500 group-hover:right-3 group-hover:top-3 group-hover:h-10 group-hover:w-10"
                    />

                    <span className="absolute bottom-5 left-5 text-[9px] font-bold uppercase tracking-[0.2em] text-white">
                      SVCE / E-CELL
                    </span>

                    <span className="absolute bottom-4 right-5 flex h-8 w-8 items-center justify-center border border-white/30 bg-black/20 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </div>

                  {/* Speaker information */}
                  <div className="flex min-h-[12rem] flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--color-orange)]">
                          Industry Network
                        </span>

                        <span className="font-mono text-[9px] tabular-nums text-muted-foreground">
                          {String(
                            (index % featuredSpeakers.length) + 1
                          ).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight text-foreground transition-colors duration-300 group-hover:text-[var(--color-orange)]">
                        {speaker.name}
                      </h3>

                      <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
                        {speaker.designation}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                      <span className="text-[9px] font-mono uppercase tracking-[0.14em] text-muted-foreground">
                        Speaker Profile
                      </span>

                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-blue)] transition-all duration-300 group-hover:scale-150 group-hover:bg-[var(--color-orange)]" />
                    </div>
                  </div>

                  {/* Bottom hover accent */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--color-orange)] transition-all duration-500 group-hover:w-full"
                  />
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Marquee controls */}
        <div className="mt-8 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              {String(featuredSpeakers.length).padStart(2, "0")} People in Our Network
            </p>

            <p className="mt-1 text-[10px] text-muted-foreground">
              Founders, leaders and ecosystem builders
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              {prefersReducedMotion
                ? "Reduced motion"
                : isManuallyPaused
                  ? "Playback paused"
                  : isPaused
                    ? "Temporarily paused"
                    : "Auto scrolling"}
            </span>

            <button
              type="button"
              onClick={() =>
                setIsManuallyPaused((previous) => !previous)
              }
              disabled={prefersReducedMotion}
              aria-pressed={isManuallyPaused}
              aria-label={
                isManuallyPaused
                  ? "Resume speaker scrolling"
                  : "Pause speaker scrolling"
              }
              className="group inline-flex min-h-11 items-center justify-center gap-3 border border-border bg-card px-5 text-[10px] font-bold uppercase tracking-[0.15em] text-foreground transition-all duration-300 hover:border-[var(--color-orange)] hover:bg-[var(--color-orange)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-orange)] focus-visible:ring-offset-4 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isManuallyPaused ? (
                <>
                  <Play size={15} fill="currentColor" aria-hidden="true" />
                  Resume
                </>
              ) : (
                <>
                  <Pause size={15} fill="currentColor" aria-hidden="true" />
                  Pause
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .speaker-marquee-track {
          animation: speaker-scroll 85s linear infinite;
          animation-play-state: ${isPaused ? "paused" : "running"};
          will-change: transform;
        }

        @keyframes speaker-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .speaker-marquee-track {
            animation: none;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
