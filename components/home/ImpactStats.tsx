
"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const stats = [
  {
    id: "01",
    value: 2500,
    plus: "+",
    label: "Students Engaged",
    detail:
      "Active student builders across SVCE engineering departments.",
    accent: "orange",
  },
  {
    id: "02",
    value: 50,
    plus: "+",
    label: "Startups Supported",
    detail:
      "Guided from early validation to incubation and launch.",
    accent: "blue",
  },
  {
    id: "03",
    value: 20,
    plus: "+",
    label: "Events & Initiatives",
    detail:
      "Hackathons, pitch challenges and founder sessions.",
    accent: "orange",
  },
  {
    id: "04",
    value: 15,
    plus: "+",
    label: "Ecosystem Partners",
    detail:
      "Industry bodies, incubators and regional startup networks.",
    accent: "blue",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

function AnimatedCounter({
  value,
  reduceMotion,
}: {
  value: number;
  reduceMotion: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.6,
  });

  const count = useMotionValue(0);

  const rounded = useTransform(count, (latest) =>
    Math.round(latest).toLocaleString("en-IN")
  );

  useEffect(() => {
    if (!isInView) return;

    if (reduceMotion) {
      count.set(value);
      return;
    }

    const controls = animate(count, value, {
      duration: 1.8,
      ease,
    });

    return () => controls.stop();
  }, [isInView, reduceMotion, value, count]);

  return (
    <motion.span ref={ref}>
      {rounded}
    </motion.span>
  );
}

export default function ImpactStats() {
  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion === true;

  return (
    <section className="relative isolate overflow-hidden border-t border-border bg-background px-5 py-20 text-foreground transition-colors duration-300 sm:px-8 sm:py-24 lg:px-16 lg:py-32">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-[#F26A36]/[0.045] blur-[130px]"
      />

      <div className="editorial-container relative">

        {/* Section heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            ease,
          }}
          className="mb-12 flex flex-col justify-between gap-8 border-b border-border pb-9 sm:mb-14 md:flex-row md:items-end"
        >
          <div>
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
              <span>Our impact</span>
            </div>

            <h2 className="heading-xl">
              BUILT AROUND
              <br />
              <span className="relative inline-block text-[#F26A36]">
                ACTION.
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
                  className="absolute -bottom-2 left-0 h-[3px] w-full origin-left bg-[#F26A36]"
                />
              </span>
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
            const accentColor = isOrange
              ? "#F26A36"
              : "var(--color-blue)";

            return (
              <motion.article
                key={stat.id}
                initial={
                  reduceMotion ? false : { opacity: 0, y: 28 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.75,
                  delay: reduceMotion ? 0 : index * 0.13,
                  ease,
                }}
                whileHover={
                  reduceMotion ? undefined : { y: -4 }
                }
                className={`group relative flex min-h-[250px] flex-col justify-between py-8 transition-colors duration-300 sm:px-7 sm:py-9 lg:px-6 xl:px-8 ${
                  index < 3 ? "border-b border-border sm:border-b-0" : ""
                } ${
                  index % 2 === 0
                    ? "sm:border-r sm:border-border"
                    : ""
                } ${
                  index === 0 || index === 1
                    ? "sm:border-b sm:border-border"
                    : ""
                } ${
                  index !== 0
                    ? "lg:border-b-0 lg:border-l lg:border-border"
                    : ""
                } ${
                  index === 3
                    ? "border-b-0"
                    : ""
                }`}
              >
                {/* Animated accent line */}
                <motion.span
                  aria-hidden="true"
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.9,
                    delay: reduceMotion ? 0 : index * 0.13 + 0.2,
                    ease,
                  }}
                  className="absolute left-0 top-0 h-px w-full origin-left"
                  style={{ backgroundColor: accentColor }}
                />

                <div>
                  {/* Index and accent */}
                  <div className="mb-10 flex items-center justify-between">
                    <span
                      className="text-xs font-bold tracking-widest"
                      style={{ color: accentColor }}
                    >
                      {stat.id}
                    </span>

                    <motion.span
                      animate={
                        reduceMotion
                          ? undefined
                          : { scale: [1, 1.25, 1] }
                      }
                      transition={{
                        duration: 3,
                        repeat: reduceMotion ? 0 : Infinity,
                        ease: "easeInOut",
                        delay: index * 0.3,
                      }}
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: accentColor }}
                    />
                  </div>

                  {/* Animated number */}
                  <div className="whitespace-nowrap font-heading text-[clamp(2.7rem,5vw,4.8rem)] font-bold leading-none tracking-[-0.065em] text-foreground transition-colors duration-300 group-hover:text-[#F26A36]">
                    <AnimatedCounter
                      value={stat.value}
                      reduceMotion={reduceMotion}
                    />

                    <span
                      className="ml-1"
                      style={{ color: accentColor }}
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
              </motion.article>
            );
          })}
        </div>

        {/* Footer note */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.2,
            ease,
          }}
          className="mt-7 flex items-center justify-between gap-4"
        >
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Measuring ideas through action
          </span>

          <ArrowUpRight
            size={17}
            className="text-[#F26A36]"
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  );
}
