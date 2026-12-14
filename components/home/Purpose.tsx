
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

const ease = [0.22, 1, 0.36, 1] as const;

export default function Purpose() {
  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion === true;

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: {
      duration: reduceMotion ? 0 : 0.85,
      delay: reduceMotion ? 0 : delay,
      ease,
    },
  });

  return (
    <section
      id="purpose"
      className="relative overflow-hidden border-t border-border bg-background px-5 py-20 text-foreground transition-colors duration-300 sm:px-8 sm:py-24 lg:px-16 lg:py-32"
    >
      {/* Subtle decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#F26A36]/[0.04] blur-3xl"
      />

      <div className="editorial-container relative">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Introduction */}
          <div className="lg:col-span-5">
            <motion.div {...reveal(0)}>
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
                <span>What drives us</span>
              </div>
            </motion.div>

            <motion.h2
              {...reveal(0.12)}
              className="heading-xl max-w-xl"
            >
              MORE THAN
              <br />
              JUST AN
              <br />
              <span className="relative inline-block text-[#F26A36]">
                IDEA.
                <motion.span
                  aria-hidden="true"
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.9,
                    delay: reduceMotion ? 0 : 0.45,
                    ease,
                  }}
                  className="absolute -bottom-2 left-0 h-[3px] w-full origin-left bg-[#F26A36]"
                />
              </span>
            </motion.h2>

            <motion.p
              {...reveal(0.28)}
              className="mt-8 max-w-md font-heading text-xl font-semibold leading-snug text-foreground sm:text-2xl"
            >
              Turning student ambition into real-world action.
            </motion.p>

            <motion.p
              {...reveal(0.4)}
              className="body-copy mt-5 max-w-md"
            >
              E-Cell SVCE creates an environment where students can explore
              entrepreneurship, develop practical skills, meet experienced
              people and take their ideas forward.
            </motion.p>

            <motion.div
              {...reveal(0.52)}
              className="mt-10 flex items-center gap-3 border-t border-border pt-6"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--color-blue)]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                SVCE Entrepreneurship Ecosystem
              </span>
            </motion.div>
          </div>

          {/* Four pillars */}
          <div className="lg:col-span-7">
            <div className="border-y border-border">
              {pillars.map((pillar, index) => {
                const isOrange = pillar.accent === "orange";
                const accentColor = isOrange ? "#F26A36" : "var(--color-blue)";

                return (
                  <motion.div
                    key={pillar.title}
                    initial={
                      reduceMotion ? false : { opacity: 0, y: 35 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.75,
                      delay: reduceMotion ? 0 : index * 0.14,
                      ease,
                    }}
                    className="group relative border-b border-border py-7 last:border-b-0 sm:py-9"
                  >
                    {/* Animated accent line */}
                    <motion.span
                      aria-hidden="true"
                      initial={reduceMotion ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.8,
                        delay: reduceMotion ? 0 : index * 0.14 + 0.2,
                        ease,
                      }}
                      className="absolute left-0 top-0 h-px w-full origin-left"
                      style={{ backgroundColor: accentColor }}
                    />

                    <div className="flex items-start gap-5 sm:gap-8">
                      {/* Number */}
                      <motion.span
                        animate={
                          reduceMotion
                            ? undefined
                            : { opacity: [0.65, 1, 0.65] }
                        }
                        transition={{
                          duration: 3,
                          repeat: reduceMotion ? 0 : Infinity,
                          ease: "easeInOut",
                          delay: index * 0.2,
                        }}
                        className="pt-2 text-xs font-bold tracking-widest"
                        style={{ color: accentColor }}
                      >
                        {pillar.num}
                      </motion.span>

                      {/* Content */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-4">
                          <h3
                            className="font-heading text-3xl font-bold tracking-[-0.05em] text-foreground transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#F26A36] sm:text-4xl md:text-5xl"
                          >
                            {pillar.title}
                          </h3>

                          <motion.span
                            whileHover={
                              reduceMotion
                                ? undefined
                                : { x: 4, y: -4, rotate: 8 }
                            }
                            transition={{ duration: 0.25, ease }}
                          >
                            <ArrowUpRight
                              size={21}
                              aria-hidden="true"
                              className="shrink-0 text-muted-foreground transition-colors duration-300 group-hover:text-[#F26A36]"
                            />
                          </motion.span>
                        </div>

                        <p className="mt-3 max-w-lg text-sm leading-[1.85] text-muted-foreground sm:text-base">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              {...reveal(0.3)}
              className="mt-5 flex justify-between text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground"
            >
              <span>Our foundation</span>
              <span>01 — 04</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
