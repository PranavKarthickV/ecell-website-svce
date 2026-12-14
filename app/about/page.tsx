
"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const principles = [
  "Fostering innovation and entrepreneurial thinking",
  "Providing resources, mentorship, and networking",
  "Organizing workshops, seminars, and competitions",
  "Connecting students with industry experts and investors",
];

const achievements = [
  { value: 1000, suffix: "+", label: "Students Impacted" },
  { value: 15, suffix: "+", label: "Startups Incubated" },
  { value: 50, suffix: "+", label: "Industry Collaborations" },
];

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-6 inline-flex items-center gap-3">
      <span className="text-xs font-bold tabular-nums text-[#F26A36]">
        {number}
      </span>
      <span className="h-px w-7 bg-[#F26A36]/60" />
      <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
        {children}
      </span>
    </div>
  );
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduceMotion ? 0 : 0.8,
        delay: reduceMotion ? 0 : delay,
        ease,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function AnimatedNumber({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) =>
    Math.round(latest).toLocaleString("en-IN")
  );
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;

    if (reduceMotion) {
      motionValue.set(value);
      return;
    }

    const controls = animate(motionValue, value, {
      duration: 1.7,
      ease: "easeOut",
    });

    return controls.stop;
  }, [isInView, motionValue, reduceMotion, value]);

  return (
    <span ref={ref} className="inline-flex items-baseline">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export default function AboutPage() {
  const reduceMotion = useReducedMotion();

  return (
    <main
      id="main-content"
      className="page-container relative min-h-screen overflow-hidden bg-background text-foreground topographic-bg"
    >
      {/* HERO */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden border-b border-border px-6 pb-24 pt-36 md:min-h-[720px] md:px-12 md:pb-32 md:pt-44">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-16 h-[450px] w-[450px] rounded-full bg-[#F26A36]/[0.07] blur-[120px]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
            >
              <div className="mb-8 flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[#F26A36]" />
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">
                  About E-Cell SVCE
                </p>
              </div>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h1
                initial={reduceMotion ? false : { opacity: 0, y: "105%" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.1, ease }}
                className="text-[clamp(4rem,11vw,9.5rem)] font-black leading-[0.88] tracking-[-0.075em]"
              >
                MORE THAN
              </motion.h1>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-5 overflow-hidden">
              <motion.h1
                initial={reduceMotion ? false : { opacity: 0, y: "105%" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.25, ease }}
                className="text-[clamp(4rem,11vw,9.5rem)] font-black leading-[0.95] tracking-[-0.075em] text-[#F26A36]"
              >
                AN IDEA.
              </motion.h1>
            </div>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55, ease }}
              className="mt-10 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl"
            >
              E-cell SVCE is dedicated to empowering students to become future
              entrepreneurs and leaders.
            </motion.p>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease }}
            className="hidden flex-col items-start gap-3 pb-3 lg:flex lg:col-span-3 lg:items-end"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
              Since 2018
            </span>
            <span className="text-right text-sm leading-relaxed text-muted-foreground">
              Learn.
              <br />
              Build.
              <br />
              Connect.
              <br />
              Launch.
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-6 right-6 flex items-center justify-between border-t border-border pt-5 md:left-12 md:right-12"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            The story behind the community
          </span>
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-[#F26A36]"
          >
            <ArrowDown size={17} />
          </motion.div>
        </motion.div>
      </section>

      {/* WHO WE ARE */}
      <section className="px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Reveal>
                <SectionLabel number="01">Who We Are</SectionLabel>
                <h2 className="max-w-xl text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
                  A COMMUNITY BUILT TO{" "}
                  <span className="text-[#F26A36]">CREATE.</span>
                </h2>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="mt-8 max-w-xl space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
                  <p>
                    The Entrepreneurship Cell (E-cell) at Sri Venkateswara
                    College of Engineering is a vibrant, student-driven
                    community that nurtures innovation, creativity, and
                    leadership. Our mission is to inspire and support students
                    in transforming their ideas into impactful ventures.
                  </p>
                  <p>
                    Since 2018, E-cell SVCE has championed entrepreneurship
                    through hands-on events, workshops, and mentorship. We
                    believe entrepreneurship is a mindset—one that values
                    curiosity, resilience, and collaboration.
                  </p>
                </div>
              </Reveal>

              <div className="mt-12 border-t border-border">
                {principles.map((item, index) => (
                  <Reveal key={item} delay={index * 0.08}>
                    <div className="group flex items-start gap-5 border-b border-border py-5">
                      <span className="mt-1 text-xs font-bold tabular-nums text-[#F26A36]">
                        0{index + 1}
                      </span>
                      <p className="flex-1 text-sm font-semibold leading-relaxed transition-colors duration-300 group-hover:text-[#F26A36] md:text-base">
                        {item}
                      </p>
                      <ArrowUpRight
                        size={17}
                        className="shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F26A36]"
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.15}>
                <div className="group relative">
                  <div className="absolute -bottom-4 -right-4 h-full w-full border border-[#F26A36]/30" />

                  <div className="relative overflow-hidden border border-border bg-card">
                    <motion.div
                      initial={
                        reduceMotion
                          ? false
                          : { clipPath: "inset(0 0 100% 0)" }
                      }
                      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, ease }}
                    >
                      <Image
                        src="/main.png"
                        alt="E-Cell SVCE community"
                        width={1200}
                        height={800}
                        priority
                        className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </motion.div>

                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 pt-20">
                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-white">
                        E-Cell SVCE
                      </p>
                      <p className="mt-1 text-sm text-white/75">
                        Where curiosity becomes creation.
                      </p>
                    </div>
                  </div>

                  <div className="relative mt-7 flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      Sri Venkateswara College of Engineering
                    </span>
                    <span className="text-xs font-bold text-[#F26A36]">
                      2018 — PRESENT
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="border-y border-border bg-card/40 px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionLabel number="02">Mission &amp; Vision</SectionLabel>
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 className="max-w-2xl text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
                THE PURPOSE.
                <br />
                <span className="text-[#F26A36]">THE POSSIBILITY.</span>
              </h2>
              <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                Building an environment where students can explore, experiment,
                and take their ideas further.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5 lg:grid-cols-12 lg:gap-7">
            <Reveal className="lg:col-span-7">
              <motion.article
                whileHover={reduceMotion ? undefined : { y: -5 }}
                transition={{ duration: 0.35, ease }}
                className="group relative flex h-full min-h-[390px] flex-col justify-between overflow-hidden border border-[#F26A36]/30 bg-background p-8 md:p-12"
              >
                <span className="pointer-events-none absolute -bottom-16 -right-2 select-none text-[15rem] font-black leading-none text-[#F26A36]/[0.055] transition-transform duration-700 group-hover:scale-110">
                  M
                </span>

                <div className="relative z-10">
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#F26A36]">
                    Our Mission
                  </span>
                  <h3 className="mt-8 max-w-lg text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                    Turning academic knowledge into real-world possibilities.
                  </h3>
                  <div className="mt-7 max-w-xl space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                    <p>
                      To create a vibrant entrepreneurial ecosystem within the
                      college that nurtures innovation, creativity, and
                      leadership among students.
                    </p>
                    <p>
                      We strive to bridge the gap between academic knowledge
                      and practical application by facilitating interactions
                      with industry experts, successful entrepreneurs, and
                      investors.
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-10 flex items-center justify-between border-t border-border pt-6">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    Purpose &amp; Impact
                  </span>
                  <ArrowUpRight
                    size={19}
                    className="text-[#F26A36] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </motion.article>
            </Reveal>

            <Reveal delay={0.15} className="lg:col-span-5">
              <motion.article
                whileHover={reduceMotion ? undefined : { y: -5 }}
                transition={{ duration: 0.35, ease }}
                className="group relative flex h-full min-h-[390px] flex-col justify-between overflow-hidden border border-border bg-background p-8 md:p-12"
              >
                <span className="pointer-events-none absolute -bottom-16 -right-2 select-none text-[15rem] font-black leading-none text-foreground/[0.035] transition-transform duration-700 group-hover:scale-110">
                  V
                </span>

                <div className="relative z-10">
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground">
                    Our Vision
                  </span>
                  <h3 className="mt-8 max-w-md text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                    A future shaped by student entrepreneurs.
                  </h3>
                  <div className="mt-7 space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                    <p>
                      To be recognized as a premier student-run entrepreneurship
                      cell that fosters innovation and entrepreneurship across
                      the region.
                    </p>
                    <p>
                      We aspire to see our college as a hub for startups and
                      innovations, where students think beyond conventional
                      career paths.
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-10 flex items-center justify-between border-t border-border pt-6">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    Long-term Aspiration
                  </span>
                  <ArrowUpRight
                    size={19}
                    className="text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F26A36]"
                  />
                </div>
              </motion.article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="relative overflow-hidden px-6 py-24 md:px-12 md:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-1/3 h-[400px] w-[400px] rounded-full bg-[#F26A36]/[0.06] blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <Reveal>
            <SectionLabel number="03">Our Achievements</SectionLabel>
            <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 className="text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
                PROGRESS
                <br />
                <span className="text-[#F26A36]">IN NUMBERS.</span>
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground md:text-base">
                Every milestone represents the ideas explored, connections
                made, and opportunities created by our community.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="relative flex h-full min-h-[330px] flex-col justify-between overflow-hidden border border-[#F26A36]/30 bg-card p-8 md:p-12">
                <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full border border-[#F26A36]/15" />
                <div className="absolute -right-2 top-0 h-36 w-36 rounded-full border border-[#F26A36]/10" />

                <span className="relative text-[10px] font-bold uppercase tracking-[0.25em] text-[#F26A36]">
                  Featured Milestone
                </span>

                <div className="relative">
                  <div className="text-7xl font-black tracking-[-0.07em] sm:text-8xl md:text-9xl">
                    <AnimatedNumber value={20} suffix="+" />
                  </div>
                  <p className="mt-3 text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    Events Organized
                  </p>
                </div>

                <div className="relative border-t border-border pt-5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    Community Impact
                  </span>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <div className="h-full border-y border-border">
                {achievements.map((item, index) => (
                  <Reveal key={item.label} delay={index * 0.12}>
                    <div className="group flex min-h-[110px] flex-col justify-center gap-2 border-b border-border py-6 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-8 md:py-8">
                      <span className="text-5xl font-black tracking-[-0.06em] transition-colors duration-300 group-hover:text-[#F26A36] md:text-6xl">
                        <AnimatedNumber
                          value={item.value}
                          suffix={item.suffix}
                        />
                      </span>
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground transition-colors duration-300 group-hover:text-foreground md:text-sm">
                        {item.label}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
