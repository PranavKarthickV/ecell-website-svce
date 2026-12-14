
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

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

export default function Network() {
  const [isSpeakersPaused, setIsSpeakersPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const prefersReducedMotion = shouldReduceMotion === true;
  const isPaused = isSpeakersPaused || prefersReducedMotion;

  const duplicatedSpeakers = [...featuredSpeakers, ...featuredSpeakers];

  return (
    <section className="relative overflow-hidden border-t border-border bg-background py-[var(--section-space)] text-foreground transition-colors duration-300">
      <div className="editorial-container">
        {/* Section heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col justify-between gap-7 md:mb-16 md:flex-row md:items-end"
        >
          <div className="max-w-3xl">
            <div className="section-eyebrow mb-5">
              <span className="h-[2px] w-8 bg-[var(--color-orange)]" />
              Founder & Industry Network
            </div>

            <h2 className="heading-xl">
              Learn From
              <br />
              People Who{" "}
              <span className="text-[var(--color-orange)]">Build.</span>
            </h2>
          </div>

          <div className="max-w-md md:pb-1">
            <p className="body-copy text-muted-foreground">
              The people behind ideas, businesses, and innovation. Meet some
              of the founders, industry leaders, and ecosystem builders who
              have engaged with the SVCE E-Cell community.
            </p>

            <div className="mt-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-blue)]">
              <span className="h-2 w-2 rounded-full bg-[var(--color-blue)]" />
              Learning beyond the classroom
            </div>
          </div>
        </motion.div>

        {/* Speaker marquee */}
        <div
          className="relative"
          onMouseEnter={() => setIsSpeakersPaused(true)}
          onMouseLeave={() => setIsSpeakersPaused(false)}
          onFocusCapture={() => setIsSpeakersPaused(true)}
          onBlurCapture={(event) => {
            if (
              !event.currentTarget.contains(
                event.relatedTarget as Node | null
              )
            ) {
              setIsSpeakersPaused(false);
            }
          }}
          onTouchStart={() => setIsSpeakersPaused(true)}
          onTouchEnd={() => setIsSpeakersPaused(false)}
          aria-label="Speakers and industry connections"
        >
          <div
            className="speaker-marquee-track flex w-max gap-5 py-3"
            aria-live="off"
          >
            {duplicatedSpeakers.map((speaker, index) => {
              const isDuplicate = index >= featuredSpeakers.length;

              return (
                <article
                  key={`${speaker.name}-${index}`}
                  aria-hidden={isDuplicate}
                  className="group flex w-[min(calc(100vw-3rem),19rem)] shrink-0 flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-[var(--color-orange)]/50 hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] sm:w-[20rem]"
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

                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent" />

                    <span className="absolute bottom-4 left-5 text-[9px] font-bold uppercase tracking-[0.2em] text-white">
                      SVCE / E-CELL
                    </span>
                  </div>

                  {/* Speaker information */}
                  <div className="flex min-h-[12rem] flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--color-orange)]">
                        Industry Network
                      </span>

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

                      <span className="h-2 w-2 rounded-full bg-[var(--color-blue)] transition-colors duration-300 group-hover:bg-[var(--color-orange)]" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Marquee controls */}
          <div className="mt-8 flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              {String(featuredSpeakers.length).padStart(2, "0")} People in Our
              Network
            </p>

            <button
              type="button"
              onClick={() => setIsSpeakersPaused((previous) => !previous)}
              disabled={prefersReducedMotion}
              aria-pressed={isSpeakersPaused}
              className="w-fit text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--color-blue)] transition-colors hover:text-[var(--color-orange)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-orange)] disabled:cursor-default disabled:opacity-60"
            >
              {prefersReducedMotion
                ? "Motion reduced"
                : isSpeakersPaused
                  ? "Resume Motion +"
                  : "Pause Motion −"}
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .speaker-marquee-track {
          animation: speaker-scroll 70s linear infinite;
          animation-play-state: ${isPaused ? "paused" : "running"};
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
          }
        }
      `}</style>
    </section>
  );
}
