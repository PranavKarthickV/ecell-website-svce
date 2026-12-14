
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const stats = [
  {
    id: "01",
    number: "2,500",
    plus: "+",
    label: "Students Engaged",
    detail:
      "Active student builders across SVCE engineering departments.",
    accent: "orange",
  },
  {
    id: "02",
    number: "50",
    plus: "+",
    label: "Startups Supported",
    detail:
      "Guided from early validation to incubation and launch.",
    accent: "blue",
  },
  {
    id: "03",
    number: "20",
    plus: "+",
    label: "Events & Initiatives",
    detail:
      "Hackathons, pitch challenges and founder sessions.",
    accent: "orange",
  },
  {
    id: "04",
    number: "15",
    plus: "+",
    label: "Ecosystem Partners",
    detail:
      "Industry bodies, incubators and regional startup networks.",
    accent: "blue",
  },
];

export default function ImpactStats() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-t border-border bg-card px-5 py-20 text-foreground transition-colors duration-300 sm:px-8 sm:py-24 lg:px-16 lg:py-32">
      {/* Subtle background detail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-[#F26A36]/[0.06] blur-[130px]"
      />

      <div className="editorial-container relative">

        {/* Section heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mb-12 flex flex-col justify-between gap-8 border-b border-border pb-9 sm:mb-14 md:flex-row md:items-end"
        >
          <div>
            <div className="section-eyebrow mb-8 flex items-center gap-3">
              <span className="h-px w-9 bg-[#F26A36]" />
              <span>Our impact</span>
            </div>

            <h2 className="heading-xl">
              BUILT AROUND
              <br />
              <span className="text-[#F26A36]">ACTION.</span>
            </h2>
          </div>

          <p className="body-copy max-w-md md:pb-1">
            An entrepreneurial ecosystem bringing together students,
            founders, mentors, alumni and industry to turn ambition
            into meaningful action.
          </p>
        </motion.div>

        {/* Metrics */}
        <div className="grid grid-cols-1 border-y border-border sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const isOrange = stat.accent === "orange";

            return (
              <motion.div
                key={stat.id}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                }}
                className={`group flex min-h-[250px] flex-col justify-between py-8 sm:px-7 sm:py-9 lg:px-6 xl:px-8 ${
                  index % 2 !== 0
                    ? "sm:border-l"
                    : ""
                } ${
                  index >= 2
                    ? "sm:border-t lg:border-t-0"
                    : ""
                } ${
                  index !== 0
                    ? "border-t border-border sm:border-t-0"
                    : ""
                } ${
                  index > 0
                    ? "lg:border-l"
                    : ""
                }`}
              >
                <div>
                  {/* Index and accent */}
                  <div className="mb-10 flex items-center justify-between">
                    <span
                      className={`text-xs font-bold tracking-widest ${
                        isOrange
                          ? "text-[#F26A36]"
                          : "text-[var(--color-blue)]"
                      }`}
                    >
                      {stat.id}
                    </span>

                    <span
                      className={`h-2 w-2 rounded-full ${
                        isOrange
                          ? "bg-[#F26A36]"
                          : "bg-[var(--color-blue)]"
                      }`}
                    />
                  </div>

                  {/* Number */}
                  <div className="whitespace-nowrap font-heading text-[clamp(2.7rem,5vw,4.8rem)] font-bold leading-none tracking-[-0.065em] text-foreground transition-colors duration-300 group-hover:text-[#F26A36]">
                    {stat.number}
                    <span
                      className={`ml-1 ${
                        isOrange
                          ? "text-[#F26A36]"
                          : "text-[var(--color-blue)]"
                      }`}
                    >
                      {stat.plus}
                    </span>
                  </div>

                  {/* Label */}
                  <h3 className="mt-5 font-heading text-lg font-bold tracking-tight text-foreground sm:text-xl">
                    {stat.label}
                  </h3>
                </div>

                {/* Detail */}
                <p className="mt-7 border-t border-border pt-5 text-xs leading-[1.85] text-muted-foreground transition-colors duration-300 group-hover:text-foreground sm:text-sm">
                  {stat.detail}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Footer note */}
        <div className="mt-7 flex items-center justify-between gap-4">
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Measuring ideas through action
          </span>

          <ArrowUpRight
            size={17}
            className="text-[#F26A36]"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
