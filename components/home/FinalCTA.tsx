
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MoveUpRight } from "lucide-react";

export default function FinalCTA() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden border-t border-border bg-background py-[var(--section-space)] text-foreground transition-colors duration-300">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-[26rem] w-[26rem] rounded-full bg-[var(--color-orange)]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-[26rem] w-[26rem] rounded-full bg-[var(--color-blue)]/15 blur-[130px]" />

      {/* Background grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.055]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:72px_72px]" />
      </div>

      <div className="editorial-container relative z-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center"
        >
          {/* Eyebrow */}
          <div className="section-eyebrow mb-7 justify-center">
            <span className="h-[2px] w-8 bg-[var(--color-orange)]" />
            Ready to build?
            <span className="h-[2px] w-8 bg-[var(--color-orange)]" />
          </div>

          {/* Main heading */}
          <h2 className="display-heading max-w-6xl">
            START SOMETHING
            <span className="mt-2 block text-[var(--color-orange)]">
              THAT MATTERS.
            </span>
          </h2>

          <p className="body-lg mx-auto mt-8 max-w-2xl text-muted-foreground">
            Every meaningful venture starts somewhere. Bring your curiosity,
            your ideas, and your ambition. Let&apos;s build what comes next.
          </p>

          {/* Calls to action */}
          <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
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
          </div>

          {/* Closing brand line */}
          <div className="mt-16 flex w-full flex-col items-center justify-between gap-4 border-t border-border pt-6 text-[9px] font-bold uppercase tracking-[0.18em] text-muted-foreground sm:flex-row">
            <span>Entrepreneurship Cell · SVCE</span>

            <span className="text-[var(--color-blue)]">
              Think. Build. Launch.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
