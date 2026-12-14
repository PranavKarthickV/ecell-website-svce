
"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  GraduationCap,
  Briefcase,
  BookOpen,
  Target,
} from "lucide-react";

export interface ServiceData {
  title: string;
  icon: ReactNode;
  description: string;
  details: string;
  features: string[];
  route: string;
}

export const servicesData: ServiceData[] = [
  {
    title: "Minor Degree in Entrepreneurship",
    icon: <GraduationCap className="h-6 w-6" />,
    description:
      "Build formal business and startup knowledge alongside your engineering degree. Offered by EPIC for eligible SVCE students.",
    details:
      "Offered by EPIC, this academic opportunity supports eligible SVCE students who want to formally pursue entrepreneurship education as a minor alongside their engineering studies.",
    features: [
      "Offered by EPIC at SVCE",
      "Tailored for eligible engineering students",
      "Structured curriculum in business ideation and venture management",
      "Academic credit and formal certification",
    ],
    route: "/programs#minor-degree",
  },
  {
    title: "Incubation Center",
    icon: <Briefcase className="h-6 w-6" />,
    description:
      "Entrepreneurial and managerial development through incubation support and campus facilities.",
    details:
      "Our incubation center provides a supportive environment for startups to grow and scale. We offer workspace support, funding opportunities, and expert guidance to help transform ideas into businesses.",
    features: [
      "Incubator MSME affiliation",
      "Co-working facilities and workspace",
      "Seed funding and investment connections",
      "Technology and infrastructure guidance",
    ],
    route: "/programs#incubation",
  },
  {
    title: "Founder & Industry Sessions",
    icon: <BookOpen className="h-6 w-6" />,
    description:
      "Workshops, masterclasses and founder conversations that give students exposure to industry experience.",
    details:
      "We offer workshops and speaker sessions designed to support different stages of the entrepreneurial journey, from ideation to execution and growth.",
    features: [
      "Guest speaker sessions",
      "Hands-on pitch and business model workshops",
      "Industry collaboration opportunities",
      "Q&A with alumni and founders",
    ],
    route: "/programs#workshops",
  },
  {
    title: "Startup Challenges",
    icon: <Target className="h-6 w-6" />,
    description:
      "Hackathons, Pitch Wars and Decode X challenges that encourage students to test ideas and think strategically.",
    details:
      "Competitions where student teams present business models, marketing strategies and product prototypes to judges and mentors.",
    features: [
      "Calibrations and Pitch Wars events",
      "Multi-round problem solving",
      "Feedback from industry judges",
      "Awards and recognition for selected ventures",
    ],
    route: "/programs#challenges",
  },
];

interface ProgramsProps {
  onSelectService: (index: number) => void;
}

const programmeIcons = [
  GraduationCap,
  Briefcase,
  BookOpen,
  Target,
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Programs({ onSelectService }: ProgramsProps) {
  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion === true;

  return (
    <section className="relative isolate overflow-hidden border-t border-border bg-background px-5 py-20 text-foreground transition-colors duration-300 sm:px-8 sm:py-24 lg:px-16 lg:py-32">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[#F26A36]/[0.035] blur-3xl"
      />

      <div className="editorial-container relative">
        {/* Header */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            ease,
          }}
          className="mb-14 grid gap-8 lg:mb-16 lg:grid-cols-12 lg:items-end"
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
              <span>What we offer</span>
            </div>

            <h2 className="heading-xl max-w-4xl">
              WHERE AMBITION
              <br />
              GETS{" "}
              <span className="relative inline-block text-[#F26A36]">
                STRUCTURE.
                <motion.span
                  aria-hidden="true"
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.9,
                    delay: reduceMotion ? 0 : 0.25,
                    ease,
                  }}
                  className="absolute -bottom-2 left-0 h-[3px] w-full origin-left bg-[#F26A36]"
                />
              </span>
            </h2>
          </div>

          <p className="body-copy max-w-md lg:col-span-4 lg:pb-1">
            From entrepreneurship education to startup challenges,
            discover opportunities to learn, experiment and take ideas
            forward.
          </p>
        </motion.div>

        {/* Programme rows */}
        <div className="border-t border-border">
          {servicesData.map((service, index) => {
            const Icon = programmeIcons[index];
            const isOrange = index % 2 === 0;
            const accentColor = isOrange
              ? "#F26A36"
              : "var(--color-blue)";

            return (
              <motion.article
                key={service.title}
                initial={
                  reduceMotion ? false : { opacity: 0, y: 30 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.75,
                  delay: reduceMotion ? 0 : index * 0.12,
                  ease,
                }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -3 }
                }
                className="group relative grid gap-6 border-b border-border py-8 transition-colors duration-300 sm:py-10 md:grid-cols-12 md:items-center md:gap-8 lg:py-12"
              >
                {/* Animated top accent */}
                <motion.span
                  aria-hidden="true"
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.85,
                    delay: reduceMotion ? 0 : index * 0.12 + 0.15,
                    ease,
                  }}
                  className="absolute left-0 top-0 h-px w-full origin-left"
                  style={{ backgroundColor: accentColor }}
                />

                {/* Index and icon */}
                <div className="flex items-center gap-5 md:col-span-2 md:flex-col md:items-start md:gap-5">
                  <span
                    className="text-xs font-bold tracking-widest"
                    style={{ color: accentColor }}
                  >
                    0{index + 1}
                  </span>

                  <motion.div
                    whileHover={
                      reduceMotion
                        ? undefined
                        : { y: -4, rotate: -5, scale: 1.06 }
                    }
                    transition={{ duration: 0.3, ease }}
                    className={`flex h-12 w-12 items-center justify-center rounded-sm border transition-colors duration-300 ${
                      isOrange
                        ? "border-[#F26A36]/25 bg-[#F26A36]/10 text-[#F26A36] group-hover:border-[#F26A36] group-hover:bg-[#F26A36] group-hover:text-white"
                        : "border-[var(--color-blue)]/25 bg-[var(--color-blue)]/10 text-[var(--color-blue)] group-hover:border-[var(--color-blue)] group-hover:bg-[var(--color-blue)] group-hover:text-white"
                    }`}
                  >
                    <Icon
                      size={21}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </motion.div>
                </div>

                {/* Main content */}
                <div className="min-w-0 md:col-span-7">
                  <h3 className="font-heading text-2xl font-bold leading-tight tracking-[-0.045em] text-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#F26A36] sm:text-3xl lg:text-4xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 max-w-2xl text-sm leading-[1.85] text-muted-foreground sm:text-base">
                    {service.description}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:col-span-3 md:flex-col md:items-start md:gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectService(index)}
                    className="group/detail inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#F26A36] transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26A36] focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                  >
                    View Details
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover/detail:-translate-y-1 group-hover/detail:translate-x-1"
                    />
                  </button>

                  <Link
                    href={service.route}
                    className="group/link inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-[var(--color-blue)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-blue)] focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                  >
                    Explore Programme
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover/link:-translate-y-1 group-hover/link:translate-x-1"
                    />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.2,
            ease,
          }}
          className="mt-6 flex flex-wrap items-center justify-between gap-3"
        >
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Opportunities to turn ideas into action
          </span>

          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Four pathways
          </span>
        </motion.div>
      </div>
    </section>
  );
}
