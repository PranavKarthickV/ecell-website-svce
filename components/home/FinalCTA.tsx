
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MoveUpRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

export default function FinalCTA() {
  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion === true;

  const reveal = (delay: number) => ({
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
    <section className="relative isolate overflow-hidden border-t border-border bg-background py-[var(--section-space)] text-foreground transition-colors duration-300">
      {/* Ambient background */}
      <motion.div
        aria-hidden="true"
        initial={reduceMotion ? false : { scale: 0.7, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 1.8,
          ease,
        }}
        className="pointer-events-none absolute -right-32 -top-32 h-[26rem] w-[26rem] rounded-full bg-[var(--color-orange)]/10 blur-[120px]"
      />

      <motion.div
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 2,
          delay: reduceMotion ? 0 : 0.2,
          ease,
        }}
        className="pointer-events-none absolute -bottom-40 -left-32 h-[26rem] w-[26rem] rounded-full bg-[var(--color-blue)]/15 blur-[130px]"
      />

      {/* Expanding central glow */}
      <motion.div
        aria-hidden="true"
        initial={reduceMotion ? false : { scale: 0.4, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 2.2,
          ease,
        }}
        className="pointer-events-none absolute left-1/2 top-[42%] h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-orange)]/[0.035] blur-[110px]"
      />

      {/* Background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:72px_72px]" />
      </div>

      <div className="editorial-container relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Eyebrow */}
          <motion.div
            {...reveal(0)}
            className="section-eyebrow mb-7 flex items-center justify-center gap-4"
          >
            <motion.span
              initial={reduceMotion ? false : { width: 0 }}
              whileInView={{ width: 32 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                delay: reduceMotion ? 0 : 0.2,
                ease,
              }}
              className="h-[2px] bg-[var(--color-orange)]"
            />

            Ready to build?

            <motion.span
              initial={reduceMotion ? false : { width: 0 }}
              whileInView={{ width: 32 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                delay: reduceMotion ? 0 : 0.2,
                ease,
              }}
              className="h-[2px] bg-[var(--color-orange)]"
            />
          </motion.div>

          {/* Main heading */}
          <h2 className="display-heading max-w-6xl">
            <motion.span
              {...reveal(0.12)}
              className="block"
            >
              START SOMETHING
            </motion.span>

            <motion.span
              {...reveal(0.32)}
              className="relative mt-2 block text-[var(--color-orange)]"
            >
              THAT MATTERS.

              <motion.span
                aria-hidden="true"
                initial={reduceMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 1,
                  delay: reduceMotion ? 0 : 0.65,
                  ease,
                }}
                className="absolute -bottom-2 left-1/2 h-[3px] w-1/3 origin-center -translate-x-1/2 bg-[var(--color-orange)]"
              />
            </motion.span>
          </h2>

          {/* Supporting description */}
          <motion.p
            {...reveal(0.5)}
            className="body-lg mx-auto mt-10 max-w-2xl text-muted-foreground"
          >
            Every meaningful venture starts somewhere. Bring your curiosity,
            your ideas, and your ambition. Let&apos;s build what comes next.
          </motion.p>

          {/* Calls to action */}
          <motion.div
            {...reveal(0.7)}
            className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
          >
            <Link
              href="/contact"
              className="group inline-flex min-h-14 w-full items-center justify-center gap-4 rounded-full bg-[var(--color-orange)] px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--color-orange-dark)] hover:shadow-[0_14px_35px_rgba(242,106,54,0.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-orange)] sm:w-auto"
            >
              Join E-Cell

              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/about"
              className="group inline-flex min-h-14 w-full items-center justify-center gap-4 rounded-full border border-border bg-card/40 px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-blue)] hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-blue)] sm:w-auto"
            >
              Explore E-Cell

              <MoveUpRight className="h-4 w-4 text-[var(--color-blue)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </motion.div>

          {/* Closing brand line */}
          <div className="relative mt-16 w-full">
            <motion.div
              initial={reduceMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 1,
                delay: reduceMotion ? 0 : 0.85,
                ease,
              }}
              className="h-px w-full origin-center bg-border"
            />

            <motion.div
              {...reveal(0.9)}
              className="flex flex-col items-center justify-between gap-4 pt-6 text-[9px] font-bold uppercase tracking-[0.18em] text-muted-foreground sm:flex-row"
            >
              <span>Entrepreneurship Cell · SVCE</span>

              <span className="text-[var(--color-blue)]">
                Think. Build. Launch.
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
