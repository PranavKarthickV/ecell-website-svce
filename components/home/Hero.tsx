
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion === true;

  const ease = [0.22, 1, 0.36, 1] as const;

  const reveal = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduceMotion ? 0 : 1,
      delay: reduceMotion ? 0 : delay,
      ease,
    },
  });

  const headingWords = [
    { word: "IDEAS", delay: 0.35, accent: false },
    { word: "INTO", delay: 0.82, accent: false },
    { word: "IMPACT.", delay: 1.29, accent: true },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-background text-foreground transition-colors duration-500">

      {/* Ambient background glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 h-[520px] w-[520px] rounded-full bg-[var(--color-orange)]/[0.08] blur-[110px]"
        animate={
          reduceMotion
            ? undefined
            : {
                scale: [1, 1.12, 1],
                opacity: [0.55, 0.85, 0.55],
                x: [0, -25, 0],
                y: [0, 20, 0],
              }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 -left-52 h-[480px] w-[480px] rounded-full bg-[var(--color-blue)]/[0.045] blur-[120px]"
        animate={
          reduceMotion
            ? undefined
            : {
                scale: [1, 1.15, 1],
                opacity: [0.3, 0.6, 0.3],
              }
        }
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-16 lg:pb-24 lg:pt-36">

        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">

          {/* LEFT: Introduction */}
          <div className="relative z-10 lg:col-span-7">

            {/* Eyebrow */}
            <motion.div {...reveal(0.1)}>
              <div className="mb-7 flex items-center gap-3 sm:mb-9">
                <motion.span
                  initial={
                    reduceMotion ? false : { scaleX: 0 }
                  }
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: reduceMotion ? 0 : 1,
                    delay: reduceMotion ? 0 : 0.2,
                    ease,
                  }}
                  style={{ transformOrigin: "left" }}
                  className="h-[2px] w-9 shrink-0 bg-[var(--color-orange)]"
                />

                <span className="section-eyebrow">
                  SVCE Entrepreneurship Cell
                </span>
              </div>
            </motion.div>

            {/* Main headline */}
            <h1 className="display-heading max-w-4xl">
              {headingWords.map(({ word, delay, accent }) => (
                <span
                  key={word}
                  className="block overflow-hidden pb-[0.06em]"
                >
                  <motion.span
                    className={`block ${
                      accent ? "text-[var(--color-orange)]" : ""
                    }`}
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, y: "110%" }
                    }
                    animate={{
                      opacity: 1,
                      y: "0%",
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 1.05,
                      delay: reduceMotion ? 0 : delay,
                      ease,
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Supporting description */}
            <motion.div {...reveal(2.55)}>
              <p className="body-lg mt-7 max-w-[510px] text-muted-foreground sm:mt-9">
                E-Cell SVCE is a community where students explore ideas,
                build solutions, connect with entrepreneurs and take their
                first steps towards creating something meaningful.
              </p>
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              {...reveal(2.9)}
              className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10"
            >
              <motion.div
                whileHover={reduceMotion ? undefined : { y: -4 }}
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                transition={{ duration: 0.25, ease }}
              >
                <Link
                  href="/contact"
                  className="group inline-flex min-h-14 items-center justify-center gap-5 bg-[var(--color-orange)] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-[var(--color-orange-dark)] hover:shadow-[0_14px_35px_rgba(242,106,54,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-orange)]"
                >
                  Join E-Cell

                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>

              <motion.div
                whileHover={reduceMotion ? undefined : { y: -4 }}
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                transition={{ duration: 0.25, ease }}
              >
                <Link
                  href="/programs"
                  className="group inline-flex min-h-14 items-center justify-center gap-4 border border-border px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-foreground transition-all duration-300 hover:border-[var(--color-orange)] hover:text-[var(--color-orange)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-orange)]"
                >
                  Explore Initiatives

                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              {...reveal(3.25)}
              className="mt-12 hidden items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground sm:flex"
            >
              <motion.span
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, 6, 0] }
                }
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ArrowDown
                  size={14}
                  className="text-[var(--color-orange)]"
                />
              </motion.span>

              Discover what we do
            </motion.div>
          </div>

          {/* RIGHT: Hero image */}
          <div className="relative isolate lg:col-span-5">

            {/* Floating orange accent */}
            <motion.div
              aria-hidden="true"
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, scale: 0.75, rotate: -8 }
              }
              animate={
                reduceMotion
                  ? { opacity: 1, scale: 1, rotate: 0 }
                  : {
                      opacity: 1,
                      scale: 1,
                      rotate: [0, 2, 0],
                      y: [0, -7, 0],
                    }
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      opacity: { duration: 0.8, delay: 0.7 },
                      scale: { duration: 1, delay: 0.7, ease },
                      rotate: {
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                      y: {
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }
              }
              className="pointer-events-none absolute -bottom-6 -left-5 z-0 h-28 w-28 bg-[var(--color-orange)] sm:-bottom-8 sm:-left-8 sm:h-36 sm:w-36"
            />

            {/* Image frame */}
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 35, scale: 0.96 }
              }
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              transition={{
                duration: reduceMotion ? 0 : 1.35,
                delay: reduceMotion ? 0 : 0.4,
                ease,
              }}
              whileHover={
                reduceMotion ? undefined : { y: -5 }
              }
              className="group relative z-10 ml-auto aspect-[4/5] w-full max-w-[500px] overflow-hidden bg-muted shadow-[0_25px_80px_rgba(0,0,0,0.12)]"
            >

              {/* Photograph */}
              <motion.div
                initial={
                  reduceMotion ? false : { scale: 1.12 }
                }
                animate={{ scale: 1 }}
                whileHover={
                  reduceMotion ? undefined : { scale: 1.045 }
                }
                transition={{
                  duration: reduceMotion ? 0 : 2.2,
                  delay: reduceMotion ? 0 : 0.4,
                  ease,
                }}
                className="absolute inset-0"
              >
                <Image
                  src="/images/hero-entrepreneurship.jpg"
                  alt="Students collaborating on ideas in a modern innovation workspace"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </motion.div>

              {/* Dark gradient overlay */}
              <motion.div
                initial={
                  reduceMotion ? false : { opacity: 0 }
                }
                animate={{ opacity: 1 }}
                transition={{
                  duration: reduceMotion ? 0 : 1.2,
                  delay: reduceMotion ? 0 : 0.8,
                }}
                aria-hidden="true"
                className="absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-black/10 to-black/5"
              />

              {/* Caption */}
              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 24 }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 1,
                  delay: reduceMotion ? 0 : 1.35,
                  ease,
                }}
                className="absolute inset-x-0 bottom-0 z-20 p-6 sm:p-8"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/75">
                  E-Cell SVCE
                </span>

                <p className="mt-3 max-w-sm font-heading text-2xl font-bold leading-tight text-white sm:text-3xl">
                  Where curiosity becomes creation.
                </p>

                <motion.div
                  initial={
                    reduceMotion ? false : { width: 0 }
                  }
                  animate={{ width: "48px" }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.8,
                    delay: reduceMotion ? 0 : 1.8,
                    ease,
                  }}
                  className="mt-5 h-[2px] bg-[var(--color-orange)]"
                />
              </motion.div>

              {/* Inner border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 z-30 border border-white/25 transition-all duration-500 group-hover:inset-5 group-hover:border-white/45"
              />
            </motion.div>
          </div>
        </div>

        {/* Bottom identity strip */}
        <motion.div
          {...reveal(3.4)}
          className="mt-16 border-t border-border pt-5 sm:mt-20 sm:pt-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Sri Venkateswara College of Engineering
            </p>

            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Learn <span className="mx-2 text-[var(--color-orange)]">/</span>
              Build <span className="mx-2 text-[var(--color-orange)]">/</span>
              Connect <span className="mx-2 text-[var(--color-orange)]">/</span>
              Launch
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
