
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Users,
  Cpu,
  Globe,
  Network,
  Sparkles,
} from "lucide-react";

// ─── Speaker / Industry Connections ─────────────────────────────────────────

const speakers = [
  {
    name: "Dr. Arvind A R",
    designation: "Deputy General Manager, Ashok Leyland Limited",
    image: "/inspirational-speakers/Arvind AR.jpg",
  },
  {
    name: "Mr. T. Vignesh",
    designation: "Chief Guest, Associate Business Facilitation Officer",
    image: "",
  },
  {
    name: "Gurunathraje",
    designation: "Executive Member, E-Cell",
    image: "",
  },
  {
    name: "Subash Chandra Bose",
    designation: "Executive Member, E-Cell SVCE · Co-founder, hraipal.com",
    image: "",
  },
  {
    name: "Mr. Palaniappan Narayanan",
    designation: "Co-Founder & CEO, Mocero Health Solutions, Chennai",
    image: "/inspirational-speakers/Palaniappan.jpg",
  },
  {
    name: "Mr. Shri Sivarajah Ramanathan",
    designation:
      "Mission Director, Tamil Nadu Startup and Innovation Mission",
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

// ─── Builders Guild Features ─────────────────────────────────────────────────

const guildFeatures = [
  "Workshop and seminar series",
  "Competition and hackathon events",
  "Industry collaboration programmes",
  "Resource library and tools",
  "Community building and networking",
  "Mentorship for builders",
];

const alumniStats = [
  { value: "72+", label: "Alumni Founders", index: "01" },
  { value: "10+", label: "Departments", index: "02" },
  { value: "30+", label: "Years of Alumni", index: "03" },
];

// ─── Reusable Section Label ──────────────────────────────────────────────────

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="font-mono text-xs tracking-widest text-primary">
        {number}
      </span>
      <span className="h-px w-8 bg-primary/60" />
      <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-muted-foreground">
        {children}
      </span>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function EcosystemPage() {
  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion === true;

  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <main className="page-container relative min-h-screen overflow-x-clip bg-background text-foreground topographic-bg">

      {/* ═══════════════════════════════════════════════════════════════════
          HERO
      ═══════════════════════════════════════════════════════════════════ */}

      <section className="relative flex min-h-[580px] items-center overflow-hidden border-b border-border px-6 py-28 md:min-h-[650px] md:px-12">
        {/* Ambient background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-primary/[0.09] blur-[120px]" />
          <div className="absolute -bottom-40 left-10 h-[320px] w-[320px] rounded-full bg-blue-500/[0.06] blur-[110px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.8 }}
            className="max-w-5xl"
          >
            <div className="mb-9 flex items-center gap-3">
              <span className="h-px w-9 bg-primary" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">
                E-CELL SVCE / OUR ECOSYSTEM
              </span>
            </div>

            <h1 className="display-heading max-w-5xl text-[clamp(3.5rem,9vw,8.5rem)] font-black leading-[0.88] tracking-[-0.075em]">
              A NETWORK
              <br />
              THAT{" "}
              <span className="text-primary">BUILDS.</span>
            </h1>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.7,
                delay: reduceMotion ? 0 : 0.18,
              }}
              className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
            >
              <p className="body-lg max-w-xl text-muted-foreground">
                Entrepreneurship grows through people. Discover the alumni,
                founders, mentors, and industry connections that shape the
                E-Cell SVCE community.
              </p>

              <Link
                href="#builders-guild"
                className="group inline-flex w-fit items-center gap-3 border-b border-primary/50 pb-2 text-xs font-bold uppercase tracking-[0.18em] transition-colors hover:border-primary hover:text-primary"
              >
                Explore our ecosystem
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Bottom metadata */}
          <div className="absolute bottom-7 left-0 right-0 hidden items-center justify-between border-t border-border/70 pt-4 text-[9px] font-semibold uppercase tracking-[0.22em] text-muted-foreground md:flex">
            <span>People · Ideas · Opportunities</span>
            <span>SVCE Entrepreneurship Cell</span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          MAIN CONTENT
      ═══════════════════════════════════════════════════════════════════ */}

      <div className="px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl space-y-36 md:space-y-44">

          {/* ─────────────────────────────────────────────────────────────
              01 — BUILDERS GUILD
          ───────────────────────────────────────────────────────────── */}

          <section
            id="builders-guild"
            aria-labelledby="builders-guild-heading"
            className="scroll-mt-32"
          >
            <motion.div
              {...reveal}
              className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16"
            >
              {/* Main content */}
              <div className="lg:col-span-6">
                <SectionLabel number="01">An E-Cell Initiative</SectionLabel>

                <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                  <Cpu className="h-5 w-5" />
                </div>

                <h2
                  id="builders-guild-heading"
                  className="editorial-heading text-4xl font-black leading-[0.98] tracking-[-0.055em] sm:text-5xl md:text-6xl"
                >
                  Builders
                  <br />
                  <span className="text-primary">Guild.</span>
                </h2>

                <p className="body-lg mt-8 max-w-xl text-muted-foreground">
                  Builders Guild is an E-Cell SVCE-created initiative designed
                  to support every stage of the entrepreneurial journey — from
                  ideation to execution and growth. It brings together builders,
                  mentors, and community through workshops, competitions,
                  industry collaborations, and resources.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <a
                    href="https://e-cell-builders-guild.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-primary-foreground shadow-lg shadow-primary/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20"
                  >
                    Visit Builders Guild
                    <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>

                  <span className="text-xs text-muted-foreground">
                    Build · Collaborate · Grow
                  </span>
                </div>
              </div>

              {/* Feature list */}
              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-card/70 p-6 shadow-sm sm:p-9">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-primary/[0.07] blur-3xl"
                  />

                  <div className="relative mb-8 flex items-center justify-between border-b border-border pb-5">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
                        What we enable
                      </p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        A space for ideas to take shape.
                      </p>
                    </div>
                    <Network className="h-6 w-6 text-primary/70" />
                  </div>

                  <div className="relative divide-y divide-border">
                    {guildFeatures.map((item, i) => (
                      <div
                        key={item}
                        className="group flex items-center justify-between gap-4 py-5 first:pt-0 last:pb-0"
                      >
                        <div className="flex items-center gap-5">
                          <span className="font-mono text-[11px] tracking-wider text-primary/70 transition-colors group-hover:text-primary">
                            0{i + 1}
                          </span>
                          <p className="text-sm font-semibold text-foreground transition-colors duration-300 group-hover:text-primary sm:text-base">
                            {item}
                          </p>
                        </div>

                        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* ─────────────────────────────────────────────────────────────
              02 — ALUMNI ENTREPRENEURS
          ───────────────────────────────────────────────────────────── */}

          <section
            id="alumni"
            aria-labelledby="alumni-heading"
            className="scroll-mt-32"
          >
            <motion.div
              {...reveal}
              className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16"
            >
              <div className="lg:col-span-5">
                <SectionLabel number="02">The Alumni Network</SectionLabel>

                <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                  <Users className="h-5 w-5" />
                </div>

                <h2
                  id="alumni-heading"
                  className="editorial-heading text-4xl font-black leading-[0.98] tracking-[-0.055em] sm:text-5xl md:text-6xl"
                >
                  From
                  <br />
                  <span className="text-primary">SVCE.</span>
                  <br />
                  To the world.
                </h2>

                <p className="body-lg mt-8 max-w-lg text-muted-foreground">
                  SVCE has produced a remarkable community of alumni
                  entrepreneurs who have built companies, led organisations,
                  and made their mark across industries — from technology to
                  manufacturing to healthcare.
                </p>

                <Link
                  href="/alumni"
                  className="group mt-9 inline-flex items-center gap-3 border-b border-primary/50 pb-2 text-xs font-bold uppercase tracking-[0.17em] transition-colors hover:border-primary hover:text-primary"
                >
                  Meet our alumni
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

              {/* Metrics */}
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-[1.75rem] border border-border bg-card/60">
                  {alumniStats.map((stat, i) => (
                    <div
                      key={stat.label}
                      className="group grid grid-cols-[40px_1fr] items-center gap-4 border-b border-border p-6 last:border-b-0 sm:grid-cols-[56px_1fr_auto] sm:gap-6 sm:p-8 md:p-10"
                    >
                      <span className="self-start pt-2 font-mono text-[10px] tracking-widest text-primary/70">
                        {stat.index}
                      </span>

                      <div>
                        <div className="text-5xl font-black leading-none tracking-[-0.06em] text-foreground transition-colors duration-300 group-hover:text-primary sm:text-6xl md:text-7xl">
                          {stat.value}
                        </div>
                        <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground sm:text-xs">
                          {stat.label}
                        </p>
                      </div>

                      <div className="hidden h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary sm:flex">
                        <ArrowUpRight className="h-5 w-5" />
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-right text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                  A growing network of SVCE graduates
                </p>
              </div>
            </motion.div>
          </section>

          {/* ─────────────────────────────────────────────────────────────
              03 — FOUNDERS & INDUSTRY CONNECTIONS
          ───────────────────────────────────────────────────────────── */}

          <section
            id="founders"
            aria-labelledby="founders-heading"
            className="scroll-mt-32"
          >
            <div id="mentors" className="scroll-mt-32" />

            <motion.div {...reveal}>
              <SectionLabel number="03">People Who Inspire Progress</SectionLabel>

              <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                    <Globe className="h-5 w-5" />
                  </div>

                  <h2
                    id="founders-heading"
                    className="editorial-heading text-4xl font-black leading-[0.98] tracking-[-0.055em] sm:text-5xl md:text-6xl"
                  >
                    Founders.
                    <br />
                    Mentors.
                    <br />
                    <span className="text-primary">Connections.</span>
                  </h2>
                </div>

                <p className="body-lg max-w-md text-muted-foreground lg:col-span-4 lg:pb-2">
                  People from the startup ecosystem and industry who have
                  interacted with, spoken at, or collaborated with E-Cell SVCE.
                </p>
              </div>
            </motion.div>

            {/* Speaker cards */}
            <div
              id="industry"
              className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {speakers.map((speaker, i) => (
                <motion.article
                  key={speaker.name}
                  initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.5,
                    delay: reduceMotion ? 0 : (i % 4) * 0.07,
                  }}
                  className="group relative flex min-h-[270px] flex-col overflow-hidden rounded-[1.5rem] border border-border bg-card/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/[0.06]"
                >
                  {/* Card number */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                      CONNECTION / {String(i + 1).padStart(2, "0")}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                  </div>

                  {/* Avatar */}
                  <div className="mt-8 flex h-[76px] w-[76px] items-center justify-center overflow-hidden rounded-full border border-primary/20 bg-primary/[0.07] text-lg font-bold tracking-wider text-primary transition-all duration-300 group-hover:border-primary/50 group-hover:bg-primary/10">
                    {speaker.image ? (
                      <div className="relative h-full w-full">
                        <Image
                          src={speaker.image}
                          alt={speaker.name}
                          fill
                          sizes="76px"
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                    ) : (
                      speaker.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()
                    )}
                  </div>

                  {/* Details */}
                  <div className="mt-auto pt-6">
                    <h3 className="text-base font-bold leading-snug text-foreground transition-colors duration-300 group-hover:text-primary">
                      {speaker.name}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {speaker.designation}
                    </p>

                    <div className="mt-5 h-px w-8 bg-primary/50 transition-all duration-300 group-hover:w-14" />
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          {/* ─────────────────────────────────────────────────────────────
              FINAL CTA
          ───────────────────────────────────────────────────────────── */}

          <motion.section
            {...reveal}
            className="relative isolate overflow-hidden rounded-[2rem] border border-border bg-card"
          >
            {/* Ambient accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-32 -z-10 h-[420px] w-[420px] rounded-full bg-primary/[0.12] blur-[100px]"
            />

            <div className="relative grid gap-10 p-8 sm:p-12 md:grid-cols-12 md:items-end md:p-16">
              <div className="md:col-span-8">
                <div className="mb-7 flex items-center gap-3">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
                    Your journey starts here
                  </span>
                </div>

                <h2 className="text-4xl font-black leading-[0.95] tracking-[-0.06em] sm:text-5xl md:text-7xl">
                  Be part of
                  <br />
                  something
                  <br />
                  <span className="text-primary">bigger.</span>
                </h2>

                <p className="body-lg mt-7 max-w-xl text-muted-foreground">
                  Whether you are a student, founder, mentor, or industry
                  partner — there&apos;s a place for you in the E-Cell SVCE
                  community.
                </p>
              </div>

              <div className="flex flex-col gap-3 md:col-span-4 md:items-start md:pb-2">
                <Link
                  href="/contact"
                  className="group inline-flex w-full items-center justify-between gap-5 rounded-full bg-primary px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20 md:w-fit"
                >
                  Join E-Cell
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/alumni"
                  className="group inline-flex w-full items-center justify-between gap-5 rounded-full border border-border px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary md:w-fit"
                >
                  Explore Alumni
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-border px-8 py-4 text-[9px] font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:px-12 md:px-16">
              <span>E-CELL SVCE</span>
              <span>Learn / Build / Connect / Launch</span>
            </div>
          </motion.section>

        </div>
      </div>
    </main>
  );
}
