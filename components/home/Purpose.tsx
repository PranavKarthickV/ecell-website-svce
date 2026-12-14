
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const pillars = [
  {
    num: "01",
    title: "LEARN",
    accent: "orange",
    description: (
      <>
        Develop an entrepreneurial mindset through{" "}
        <span className="font-semibold text-foreground">
          workshops, sessions and structured learning.
        </span>
      </>
    ),
  },
  {
    num: "02",
    title: "BUILD",
    accent: "blue",
    description: (
      <>
        Turn ideas into{" "}
        <span className="font-semibold text-foreground">
          prototypes, ventures and real-world projects
        </span>{" "}
        through hands-on execution.
      </>
    ),
  },
  {
    num: "03",
    title: "CONNECT",
    accent: "orange",
    description: (
      <>
        Build relationships with{" "}
        <span className="font-semibold text-foreground">
          founders, entrepreneurs, mentors, alumni and industry professionals.
        </span>
      </>
    ),
  },
  {
    num: "04",
    title: "COMPETE",
    accent: "blue",
    description: (
      <>
        Challenge yourself through{" "}
        <span className="font-semibold text-foreground">
          hackathons, pitch competitions and entrepreneurial events.
        </span>
      </>
    ),
  },
];

export default function Purpose() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-t border-border bg-background px-5 py-20 text-foreground transition-colors duration-300 sm:px-8 sm:py-24 lg:px-16 lg:py-32">
      <div className="editorial-container">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-20">

          {/* Introduction */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="section-eyebrow mb-8 flex items-center gap-3">
              <span className="h-px w-9 bg-[#F26A36]" />
              <span>What drives us</span>
            </div>

            <h2 className="heading-xl max-w-xl">
              MORE THAN
              <br />
              JUST AN
              <br />
              <span className="text-[#F26A36]">IDEA.</span>
            </h2>

            <p className="mt-8 max-w-md font-heading text-xl font-semibold leading-snug text-foreground sm:text-2xl">
              Turning student ambition into real-world action.
            </p>

            <p className="body-copy mt-5 max-w-md">
              E-Cell SVCE creates an environment where students can explore
              entrepreneurship, develop practical skills, meet experienced
              people and take their ideas forward.
            </p>

            <div className="mt-10 flex items-center gap-3 border-t border-border pt-6">
              <span className="h-2 w-2 rounded-full bg-[var(--color-blue)]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                SVCE Entrepreneurship Ecosystem
              </span>
            </div>
          </motion.div>

          {/* Four pillars */}
          <div className="lg:col-span-7">
            <div className="border-y border-border">
              {pillars.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, x: 20 }
                  }
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: shouldReduceMotion ? 0 : index * 0.08,
                  }}
                  className="group border-b border-border py-7 last:border-b-0 sm:py-9"
                >
                  <div className="flex items-start gap-5 sm:gap-8">
                    {/* Number */}
                    <span
                      className={`pt-2 text-xs font-bold tracking-widest ${
                        pillar.accent === "orange"
                          ? "text-[#F26A36]"
                          : "text-[var(--color-blue)]"
                      }`}
                    >
                      {pillar.num}
                    </span>

                    {/* Content */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="font-heading text-3xl font-bold tracking-[-0.05em] text-foreground transition-colors duration-300 group-hover:text-[#F26A36] sm:text-4xl md:text-5xl">
                          {pillar.title}
                        </h3>

                        <ArrowUpRight
                          size={21}
                          aria-hidden="true"
                          className="shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F26A36]"
                        />
                      </div>

                      <p className="mt-3 max-w-lg text-sm leading-[1.85] text-muted-foreground sm:text-base">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-5 flex justify-between text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
              <span>Our foundation</span>
              <span>01 — 04</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
