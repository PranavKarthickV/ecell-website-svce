
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Users,
  Code,
  Award,
  Building2,
  ArrowRight,
  Network,
} from "lucide-react";

const pillars = [
  {
    number: "01",
    title: "Alumni Network",
    description:
      "Connect with SVCE alumni exploring entrepreneurship and innovation across industries.",
    href: "/alumni",
    icon: Users,
  },
  {
    number: "02",
    title: "Founders & Entrepreneurs",
    description:
      "Discover opportunities for peer learning and collaboration with student and alumni founders.",
    href: "/ecosystem#founders",
    icon: Code,
  },
  {
    number: "03",
    title: "Mentors & Experts",
    description:
      "Learn from experienced people across product development, business and entrepreneurship.",
    href: "/ecosystem#mentors",
    icon: Award,
  },
  {
    number: "04",
    title: "Industry Connections",
    description:
      "Explore connections with businesses, startup networks and the wider innovation ecosystem.",
    href: "/ecosystem#industry",
    icon: Building2,
  },
];

const guildFocusAreas = [
  "Product & Hardware Hackathons",
  "Rapid MVP Prototyping",
  "Technical Mentorship",
  "Peer Code & Strategy Reviews",
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Ecosystem() {
  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion === true;

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: reduceMotion ? 0 : 0.75,
      delay: reduceMotion ? 0 : delay,
      ease,
    },
  });

  return (
    <section className="relative isolate overflow-hidden border-t border-border bg-background px-5 py-20 text-foreground transition-colors duration-300 sm:px-8 sm:py-24 lg:px-16 lg:py-32">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-[var(--color-blue)]/[0.06] blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-20 h-[380px] w-[380px] rounded-full bg-[#F26A36]/[0.045] blur-[130px]"
      />

      <div className="editorial-container relative">
        {/* Section header */}
        <motion.div
          {...reveal()}
          className="mb-12 grid gap-8 md:mb-14 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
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
              <span>Beyond the classroom</span>
            </div>

            <h2 className="heading-xl max-w-4xl">
              PEOPLE.
              <br />
              <span className="text-[#F26A36]">COMMUNITY.</span>
              <br />
              OPPORTUNITY.
            </h2>
          </div>

          <p className="body-copy max-w-md lg:col-span-4 lg:pb-1">
            Entrepreneurship grows through collaboration. Connect with
            people, communities and networks that help ideas move forward.
          </p>
        </motion.div>

        {/* Builders Guild feature */}
        <motion.div
          {...reveal(0.08)}
          className="group/guild relative mb-16 overflow-hidden border border-border bg-card transition-colors duration-500 hover:border-[#F26A36]/40 sm:mb-20"
        >
          {/* Blueprint-inspired background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#F26A36]/[0.09] blur-[110px] transition-transform duration-1000 group-hover/guild:scale-125"
          />

          <div className="relative grid gap-10 p-6 sm:p-9 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-12">
            {/* Guild introduction */}
            <div className="lg:col-span-7">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.65,
                  delay: reduceMotion ? 0 : 0.15,
                  ease,
                }}
                className="mb-7 inline-flex items-center gap-3 border border-[#F26A36]/30 bg-[#F26A36]/10 px-4 py-2"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F26A36] opacity-40" />
                  <span className="relative inline-flex h-2 w-2 bg-[#F26A36]" />
                </span>

                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#F26A36]">
                  Featured community
                </span>
              </motion.div>

              <motion.h3
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.75,
                  delay: reduceMotion ? 0 : 0.22,
                  ease,
                }}
                className="font-heading text-3xl font-bold leading-[1.02] tracking-[-0.055em] text-foreground sm:text-4xl lg:text-5xl"
              >
                E-CELL
                <br />
                <span className="text-[#F26A36]">BUILDERS GUILD.</span>
              </motion.h3>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.7,
                  delay: reduceMotion ? 0 : 0.32,
                  ease,
                }}
                className="body-copy mt-6 max-w-2xl"
              >
                A technical and product-building community by E-Cell SVCE
                focused on rapid execution, open-source building,
                hackathons and empowering student engineers to create
                meaningful products.
              </motion.p>

              <motion.a
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.65,
                  delay: reduceMotion ? 0 : 0.42,
                  ease,
                }}
                href="https://e-cell-builders-guild.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="group/link mt-8 inline-flex min-h-13 items-center gap-5 bg-[#F26A36] px-6 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#D95728] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26A36] focus-visible:ring-offset-4 focus-visible:ring-offset-card"
              >
                Explore Builders Guild
                <ExternalLink
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover/link:-translate-y-1 group-hover/link:translate-x-1"
                />
              </motion.a>
            </div>

            {/* Guild focus areas */}
            <div className="relative border-t border-border pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div className="mb-7 flex items-center justify-between gap-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  Areas of focus
                </span>

                <Network
                  size={17}
                  strokeWidth={1.5}
                  className="text-[#F26A36]"
                  aria-hidden="true"
                />
              </div>

              <div className="space-y-0">
                {guildFocusAreas.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, x: 18 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.55,
                      delay: reduceMotion ? 0 : 0.18 + index * 0.1,
                      ease,
                    }}
                    className="group/area flex items-center gap-4 border-b border-border py-4 last:border-b-0"
                  >
                    <span className="font-heading text-xs font-bold tabular-nums text-[#F26A36] transition-transform duration-300 group-hover/area:translate-x-1">
                      0{index + 1}
                    </span>

                    <span className="flex-1 text-sm font-medium text-foreground/80 transition-colors duration-300 group-hover/area:text-foreground">
                      {item}
                    </span>

                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                      className="text-muted-foreground opacity-0 transition-all duration-300 group-hover/area:translate-x-0.5 group-hover/area:-translate-y-0.5 group-hover/area:text-[#F26A36] group-hover/area:opacity-100"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom accent */}
          <motion.div
            aria-hidden="true"
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 1,
              delay: reduceMotion ? 0 : 0.25,
              ease,
            }}
            className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#F26A36]"
          />
        </motion.div>

        {/* Ecosystem connections heading */}
        <motion.div
          {...reveal()}
          className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
          <div>
            <span className="section-eyebrow">The wider network</span>

            <h3 className="mt-3 max-w-xl font-heading text-2xl font-bold tracking-[-0.04em] text-foreground sm:text-3xl">
              A community that moves ideas forward.
            </h3>
          </div>

          <Link
            href="/ecosystem"
            className="group inline-flex shrink-0 items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#F26A36] transition-colors hover:text-[var(--color-blue)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26A36] focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          >
            Explore ecosystem
            <ArrowUpRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Connected ecosystem network */}
        <div className="relative">
          {/* Desktop connection line */}
          <motion.div
            aria-hidden="true"
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: reduceMotion ? 0 : 1.3,
              delay: reduceMotion ? 0 : 0.15,
              ease,
            }}
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[25px] hidden h-px origin-left bg-gradient-to-r from-[#F26A36]/20 via-[#F26A36] to-[#F26A36]/20 sm:block"
          />

          {/* Mobile connection line */}
          <motion.div
            aria-hidden="true"
            initial={reduceMotion ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 1.3,
              delay: reduceMotion ? 0 : 0.15,
              ease,
            }}
            className="pointer-events-none absolute bottom-8 left-[19px] top-8 w-px origin-top bg-gradient-to-b from-[#F26A36]/20 via-[#F26A36] to-[#F26A36]/20 sm:hidden"
          />

          <div className="grid grid-cols-1 border-y border-border sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;

              return (
                <motion.div
                  key={pillar.number}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 24 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.65,
                    delay: reduceMotion ? 0 : 0.2 + index * 0.12,
                    ease,
                  }}
                  className={`relative ${
                    index > 0
                      ? "border-t border-border sm:border-t-0"
                      : ""
                  } ${
                    index % 2 === 1
                      ? "sm:border-l sm:border-border"
                      : ""
                  } ${
                    index >= 2
                      ? "sm:border-t sm:border-border lg:border-t-0"
                      : ""
                  } ${
                    index > 0
                      ? "lg:border-l lg:border-border"
                      : ""
                  }`}
                >
                  <Link
                    href={pillar.href}
                    className="group relative flex h-full min-h-[260px] flex-col overflow-hidden py-8 pl-12 pr-6 transition-colors duration-300 hover:bg-muted/30 sm:min-h-[290px] sm:px-6 sm:pt-0 lg:px-6 xl:px-7"
                  >
                    {/* Mobile node */}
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
                        duration: reduceMotion ? 0 : 0.45,
                        delay: reduceMotion ? 0 : 0.35 + index * 0.12,
                        ease,
                      }}
                      className="absolute left-[11px] top-8 flex h-[17px] w-[17px] items-center justify-center rounded-full border border-[#F26A36] bg-background sm:hidden"
                    >
                      <span className="h-[5px] w-[5px] rounded-full bg-[#F26A36]" />
                    </motion.span>

                    {/* Desktop node */}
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
                        duration: reduceMotion ? 0 : 0.45,
                        delay: reduceMotion ? 0 : 0.35 + index * 0.12,
                        ease,
                      }}
                      className="relative z-10 mb-8 hidden h-[17px] w-[17px] items-center justify-center rounded-full border border-[#F26A36] bg-background transition-colors duration-300 group-hover:bg-[#F26A36] sm:flex"
                    >
                      <span className="h-[5px] w-[5px] rounded-full bg-[#F26A36] transition-colors duration-300 group-hover:bg-white" />
                    </motion.span>

                    <div className="mb-7 flex items-center justify-between sm:mb-6">
                      <span className="font-heading text-xs font-bold tracking-[0.16em] text-[#F26A36]">
                        {pillar.number}
                      </span>

                      <div className="flex h-10 w-10 items-center justify-center border border-[var(--color-blue)]/20 bg-[var(--color-blue)]/[0.07] transition-all duration-300 group-hover:border-[#F26A36]/40 group-hover:bg-[#F26A36]/10">
                        <Icon
                          size={19}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className="text-[var(--color-blue)] transition-colors duration-300 group-hover:text-[#F26A36]"
                        />
                      </div>
                    </div>

                    <h4 className="font-heading text-xl font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-[#F26A36]">
                      {pillar.title}
                    </h4>

                    <p className="mt-3 flex-1 text-xs leading-[1.9] text-muted-foreground sm:text-sm">
                      {pillar.description}
                    </p>

                    <div className="mt-8 flex items-center justify-between border-t border-border pt-5 text-[9px] font-bold uppercase tracking-[0.18em] text-muted-foreground transition-colors duration-300 group-hover:text-[#F26A36]">
                      <span>Learn more</span>

                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
