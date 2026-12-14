
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  MoveUpRight,
} from "lucide-react";

const featuredEvent = {
  title: "E-Cell Inauguration Ceremony 2024–2025",
  category: "Inauguration",
  date: "October 29, 2024",
  location: "Function Hall, SVCE",
  description:
    "Official inauguration of SVCE E-Cell featuring keynote address by Mr. T. Vignesh (Associate Business Facilitating Officer, Bureau for facilitating MSME) and Guest of Honour Dr. T.J. Jeyaprabha.",
  image: "/events/inguarartion.jpg",
};

const pastEvents = [
  {
    title: "IITM Research Park Hack Day – Hardware Meetup",
    category: "Meetup",
    date: "October 2024",
    location: "IITM Research Park",
    description:
      "A hardware enthusiasts meetup featuring speaker sessions, an ideathon, and discussions on hardware innovation.",
    image: "/events/researchpark.jpg",
  },
  {
    title: "Calibrations 2024 – Pitch Wars",
    category: "Competition",
    date: "September 2024",
    location: "SVCE Campus",
    description:
      "A pitching competition where teams developed business strategies and presented their business models.",
    image: "/events/pitchwars.jpg",
  },
  {
    title: "IIT Madras E-Summit & E-Auction",
    category: "Summit",
    date: "March 1, 2025",
    location: "IIT Madras",
    description:
      "SVCE E-Cell members participated in investment simulations and startup valuation challenges.",
    image: "/events/iit_2025.jpg",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function EventsPreview() {
  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion === true;

  return (
    <section className="relative isolate overflow-hidden border-t border-border bg-background px-5 py-20 text-foreground transition-colors duration-300 sm:px-8 sm:py-24 lg:px-16 lg:py-32">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 h-[420px] w-[420px] rounded-full bg-[var(--color-blue)]/[0.045] blur-[130px]"
      />

      <div className="editorial-container relative">
        {/* Header */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            ease,
          }}
          className="mb-12 grid gap-8 border-b border-border pb-9 sm:mb-14 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-8">
            <div className="section-eyebrow mb-8 flex items-center gap-3">
              <motion.span
                initial={reduceMotion ? false : { width: 0 }}
                whileInView={{ width: 36 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.8,
                  ease,
                }}
                className="h-px bg-[#F26A36]"
              />
              <span>Campus & regional events</span>
            </div>

            <h2 className="heading-xl max-w-4xl">
              WHERE INNOVATORS
              <br />
              <span className="relative inline-block text-[var(--color-blue)]">
                COME TOGETHER.
                <motion.span
                  aria-hidden="true"
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.9,
                    delay: reduceMotion ? 0 : 0.2,
                    ease,
                  }}
                  className="absolute -bottom-2 left-0 h-[3px] w-full origin-left bg-[var(--color-blue)]"
                />
              </span>
            </h2>
          </div>

          <div className="md:col-span-4">
            <p className="body-copy max-w-md">
              A look back at the events, ideas and experiences that have
              brought our entrepreneurship community together.
            </p>

            <Link
              href="/events"
              className="group mt-6 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F26A36] transition-colors hover:text-[var(--color-blue)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26A36] focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              Explore all events
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </motion.div>

        {/* Events layout */}
        <div className="grid gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Featured event */}
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 0.85,
              ease,
            }}
            className="group overflow-hidden border border-border bg-card lg:col-span-7"
          >
            {/* Featured image */}
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { clipPath: "inset(0 0 100% 0)" }
              }
              whileInView={{ clipPath: "inset(0 0 0% 0)" }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 1,
                delay: reduceMotion ? 0 : 0.15,
                ease,
              }}
              className="relative aspect-[16/10] overflow-hidden bg-muted sm:aspect-[16/9]"
            >
              <Image
                src={featuredEvent.image}
                alt={featuredEvent.title}
                fill
                priority={false}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent"
              />

              <span className="absolute left-5 top-5 bg-[#F26A36] px-4 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-white">
                {featuredEvent.category}
              </span>

              <span className="absolute bottom-5 left-5 text-[9px] font-bold uppercase tracking-[0.2em] text-white">
                Featured archive event
              </span>

              <motion.span
                aria-hidden="true"
                initial={reduceMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.8,
                  delay: reduceMotion ? 0 : 0.8,
                  ease,
                }}
                className="absolute bottom-0 left-0 h-1 w-full origin-left bg-[#F26A36]"
              />
            </motion.div>

            {/* Featured content */}
            <div className="p-5 sm:p-7 lg:p-8">
              <div className="mb-5 flex flex-wrap gap-x-6 gap-y-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays
                    size={15}
                    className="text-[#F26A36]"
                    aria-hidden="true"
                  />
                  {featuredEvent.date}
                </span>

                <span className="inline-flex items-center gap-2">
                  <MapPin
                    size={15}
                    className="text-[var(--color-blue)]"
                    aria-hidden="true"
                  />
                  {featuredEvent.location}
                </span>
              </div>

              <h3 className="font-heading text-2xl font-bold leading-tight tracking-[-0.04em] text-foreground transition-colors duration-300 group-hover:text-[#F26A36] sm:text-3xl">
                {featuredEvent.title}
              </h3>

              <p className="body-copy mt-4">
                {featuredEvent.description}
              </p>

              <Link
                href="/events"
                className="group/archive mt-7 inline-flex items-center gap-3 border-t border-border pt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--color-blue)] transition-colors hover:text-[#F26A36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26A36] focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                View event archive
                <MoveUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover/archive:-translate-y-1 group-hover/archive:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.article>

          {/* Supporting events — dedicated timeline rail */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {pastEvents.map((event, index) => {
              const isLast = index === pastEvents.length - 1;

              return (
                <motion.article
                  key={event.title}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, x: 24 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.7,
                    delay: reduceMotion ? 0 : index * 0.15,
                    ease,
                  }}
                  className="group relative grid flex-1 grid-cols-[24px_minmax(0,1fr)] gap-3"
                >
                  {/* Dedicated timeline column */}
                  <div className="relative">
                    {/* Connector to the next marker */}
                    {!isLast && (
                      <motion.div
                        aria-hidden="true"
                        initial={
                          reduceMotion ? false : { scaleY: 0 }
                        }
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.8,
                          delay: reduceMotion ? 0 : index * 0.15 + 0.25,
                          ease,
                        }}
                        className="absolute bottom-[-51px] left-1/2 top-[35px] w-px origin-top -translate-x-1/2 bg-border"
                      />
                    )}

                    {/* Marker */}
                    <div className="absolute left-1/2 top-[26px] z-10 flex h-[18px] w-[18px] -translate-x-1/2 items-center justify-center">
                      {/* Animated outer ring */}
                      <motion.span
                        aria-hidden="true"
                        initial={
                          reduceMotion
                            ? false
                            : { scale: 0.5, opacity: 0 }
                        }
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.5,
                          delay: reduceMotion ? 0 : index * 0.15 + 0.2,
                          ease,
                        }}
                        className="absolute inset-0 rounded-full border border-[#F26A36]/60"
                      />

                      {/* Subtle center point */}
                      <motion.span
                        aria-hidden="true"
                        initial={
                          reduceMotion
                            ? false
                            : { scale: 0, opacity: 0 }
                        }
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.35,
                          delay: reduceMotion ? 0 : index * 0.15 + 0.35,
                          ease,
                        }}
                        className="h-[5px] w-[5px] rounded-full bg-[#F26A36]"
                      />
                    </div>
                  </div>

                  {/* Event card */}
                  <motion.div
                    whileHover={
                      reduceMotion ? undefined : { y: -3 }
                    }
                    transition={{ duration: 0.3, ease }}
                    className="flex min-w-0 flex-col justify-between border border-border bg-card p-4 transition-colors duration-300 hover:border-[#F26A36]/50 sm:p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="bg-[var(--color-blue)]/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--color-blue)]">
                          {event.category}
                        </span>

                        <span className="text-[10px] font-medium text-muted-foreground">
                          {event.date}
                        </span>
                      </div>

                      <div className="mt-4 flex gap-4">
                        <div className="relative h-20 w-24 shrink-0 overflow-hidden bg-muted sm:h-24 sm:w-28">
                          <Image
                            src={event.image}
                            alt={event.title}
                            fill
                            sizes="112px"
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                          />

                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10"
                          />
                        </div>

                        <div className="min-w-0">
                          <h3 className="font-heading text-base font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-[#F26A36] sm:text-lg">
                            {event.title}
                          </h3>

                          <p className="mt-2 line-clamp-2 text-xs leading-[1.7] text-muted-foreground">
                            {event.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                      <span className="inline-flex min-w-0 items-center gap-2 text-[10px] font-medium text-muted-foreground">
                        <MapPin
                          size={13}
                          className="shrink-0 text-[var(--color-blue)]"
                          aria-hidden="true"
                        />
                        <span className="truncate">{event.location}</span>
                      </span>

                      <ArrowRight
                        size={15}
                        className="shrink-0 text-[#F26A36] transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </motion.div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Archive note */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.2,
            ease,
          }}
          className="mt-7 flex flex-wrap items-center justify-between gap-3"
        >
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Event archive highlights
          </span>

          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            2024 — 2025
          </span>
        </motion.div>
      </div>
    </section>
  );
}
