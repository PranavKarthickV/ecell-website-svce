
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

export default function EventsPreview() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-t border-border bg-background px-5 py-20 text-foreground transition-colors duration-300 sm:px-8 sm:py-24 lg:px-16 lg:py-32">
      <div className="editorial-container">

        {/* Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mb-12 grid gap-8 border-b border-border pb-9 sm:mb-14 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-8">
            <div className="section-eyebrow mb-8 flex items-center gap-3">
              <span className="h-px w-9 bg-[#F26A36]" />
              <span>Campus & regional events</span>
            </div>

            <h2 className="heading-xl max-w-4xl">
              WHERE INNOVATORS
              <br />
              <span className="text-[var(--color-blue)]">
                COME TOGETHER.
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
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">

          {/* Featured event */}
          <motion.article
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="group overflow-hidden border border-border bg-card lg:col-span-7"
          >
            {/* Featured image */}
            <div className="relative aspect-[16/10] overflow-hidden bg-muted sm:aspect-[16/9]">
              <Image
                src={featuredEvent.image}
                alt={featuredEvent.title}
                fill
                priority={false}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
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
            </div>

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
                className="mt-7 inline-flex items-center gap-3 border-t border-border pt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--color-blue)] transition-colors hover:text-[#F26A36] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26A36] focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                View event archive
                <MoveUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </motion.article>

          {/* Supporting events */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {pastEvents.map((event, index) => (
              <motion.article
                key={event.title}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, x: 20 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                }}
                className="group flex flex-1 flex-col justify-between border border-border bg-card p-4 transition-colors duration-300 hover:border-[#F26A36]/50 sm:p-5"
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
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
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
              </motion.article>
            ))}
          </div>
        </div>

        {/* Archive note */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Event archive highlights
          </span>

          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            2024 — 2025
          </span>
        </div>
      </div>
    </section>
  );
}
