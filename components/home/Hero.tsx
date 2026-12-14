
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.75,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section className="relative overflow-hidden bg-background text-foreground transition-colors duration-300">

      {/* Atmospheric background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 h-[520px] w-[520px] rounded-full bg-[#F26A36]/[0.07] blur-[110px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-16 lg:pb-24 lg:pt-36">

        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">

          {/* LEFT: Main introduction */}

          <div className="relative z-10 lg:col-span-7">

            {/* Eyebrow */}

            <motion.div {...reveal(0)}>
              <div className="mb-7 flex items-center gap-3 sm:mb-9">
                <span className="h-[2px] w-9 bg-[#F26A36]" />

                <span className="section-eyebrow">
                  SVCE Entrepreneurship Cell
                </span>
              </div>
            </motion.div>

            {/* Main headline */}

            <motion.h1
              {...reveal(0.1)}
              className="display-heading max-w-4xl"
            >
              IDEAS
              <br />
              INTO
              <br />
              <span className="text-[#F26A36]">IMPACT.</span>
            </motion.h1>

            {/* Introduction */}

            <motion.p
              {...reveal(0.2)}
              className="body-lg mt-7 max-w-[510px] text-muted-foreground sm:mt-9"
            >
              E-Cell SVCE is a community where students explore ideas,
              build solutions, connect with entrepreneurs and take their
              first steps towards creating something meaningful.
            </motion.p>

            {/* Actions */}

            <motion.div
              {...reveal(0.3)}
              className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10"
            >
              <Link
                href="/contact"
                className="group inline-flex min-h-14 items-center justify-center gap-5 bg-[#F26A36] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#D95727]"
              >
                Join E-Cell

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/programs"
                className="group inline-flex min-h-14 items-center justify-center gap-4 border border-border px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-foreground transition-all duration-300 hover:border-[#F26A36] hover:text-[#F26A36]"
              >
                Explore Initiatives

                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>

            {/* Scroll indicator */}

            <motion.div
              {...reveal(0.4)}
              className="mt-12 hidden items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground sm:flex"
            >
              <ArrowDown size={14} className="text-[#F26A36]" />
              Discover what we do
            </motion.div>
          </div>

          {/* RIGHT: Event photography */}

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.9,
              delay: shouldReduceMotion ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative lg:col-span-5"
          >
            <div className="relative ml-auto aspect-[4/5] w-full max-w-[500px] overflow-hidden bg-muted">

              <Image
                src="/events/inguarartion.jpg"
                alt="Students and guests at the E-Cell SVCE inauguration"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.025]"
              />

              {/* Image overlay */}

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-black/10" />

              {/* Image caption */}

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/70">
                  E-Cell SVCE
                </span>

                <p className="mt-3 max-w-sm font-heading text-2xl font-bold leading-tight text-white sm:text-3xl">
                  Where curiosity becomes creation.
                </p>
              </div>

              {/* Inner image frame */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 border border-white/25"
              />
            </div>

            {/* Orange editorial accent */}

            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-4 -z-0 h-28 w-28 bg-[#F26A36] sm:-left-7 sm:h-36 sm:w-36"
            />
          </motion.div>
        </div>

        {/* Bottom identity strip */}

        <div className="mt-16 border-t border-border pt-5 sm:mt-20 sm:pt-6">

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Sri Venkateswara College of Engineering
            </p>

            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Learn <span className="mx-2 text-[#F26A36]">/</span>
              Build <span className="mx-2 text-[#F26A36]">/</span>
              Connect <span className="mx-2 text-[#F26A36]">/</span>
              Launch
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
