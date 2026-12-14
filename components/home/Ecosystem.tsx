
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

export default function Ecosystem() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-t border-border bg-background px-5 py-20 text-foreground transition-colors duration-300 sm:px-8 sm:py-24 lg:px-16 lg:py-32">
      {/* Background detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-[var(--color-blue)]/[0.07] blur-[130px]"
      />

      <div className="editorial-container relative">

        {/* Section header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mb-12 grid gap-8 md:mb-14 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-8">
            <div className="section-eyebrow mb-8 flex items-center gap-3">
              <span className="h-px w-9 bg-[#F26A36]" />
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

        {/* Featured Builders Guild */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative mb-16 overflow-hidden border border-border bg-card p-6 transition-colors duration-300 sm:p-9 lg:mb-20 lg:p-12"
        >
          {/* Decorative accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#F26A36]/[0.08] blur-[110px]"
          />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">

            {/* Guild introduction */}
            <div className="lg:col-span-7">
              <div className="mb-7 inline-flex items-center gap-3 border border-[#F26A36]/30 bg-[#F26A36]/10 px-4 py-2">
                <span className="h-2 w-2 bg-[#F26A36]" />
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#F26A36]">
                  Featured community
                </span>
              </div>

              <h3 className="font-heading text-3xl font-bold leading-[1.02] tracking-[-0.055em] text-foreground sm:text-4xl lg:text-5xl">
                E-CELL
                <br />
                <span className="text-[#F26A36]">BUILDERS GUILD.</span>
              </h3>

              <p className="body-copy mt-6 max-w-2xl">
                A technical and product-building community by E-Cell SVCE
                focused on rapid execution, open-source building,
                hackathons and empowering student engineers to create
                meaningful products.
              </p>

              <a
                href="https://e-cell-builders-guild.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex min-h-13 items-center gap-5 bg-[#F26A36] px-6 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#D95728] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F26A36] focus-visible:ring-offset-4 focus-visible:ring-offset-card"
              >
                Explore Builders Guild
                <ExternalLink
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>

            {/* Guild focus areas */}
            <div className="border-t border-border pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Areas of focus
              </span>

              <ul className="mt-6 space-y-5">
                {guildFocusAreas.map((item, index) => (
                  <li key={item} className="flex items-center gap-4">
                    <span className="text-xs font-bold text-[#F26A36]">
                      0{index + 1}
                    </span>

                    <span className="text-sm font-medium text-foreground/80">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Ecosystem connections heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="section-eyebrow">
              The wider network
            </span>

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
        </div>

        {/* Ecosystem connections */}
        <div className="grid grid-cols-1 border-y border-border sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;

            return (
              <motion.div
                key={pillar.number}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                }}
                className={`${
                  index > 0
                    ? "border-t border-border sm:border-l sm:border-t-0"
                    : ""
                } ${
                  index === 2
                    ? "lg:border-l"
                    : ""
                }`}
              >
                <Link
                  href={pillar.href}
                  className="group flex h-full flex-col px-5 py-8 transition-colors duration-300 hover:bg-muted/40 sm:px-7 lg:px-6 xl:px-8"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-[#F26A36]">
                      {pillar.number}
                    </span>

                    <Icon
                      size={21}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="text-[var(--color-blue)] transition-colors duration-300 group-hover:text-[#F26A36]"
                    />
                  </div>

                  <h4 className="font-heading text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-[#F26A36]">
                    {pillar.title}
                  </h4>

                  <p className="mt-3 flex-1 text-xs leading-[1.9] text-muted-foreground sm:text-sm">
                    {pillar.description}
                  </p>

                  <div className="mt-8 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.18em] text-muted-foreground transition-colors group-hover:text-[#F26A36]">
                    Learn more
                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
