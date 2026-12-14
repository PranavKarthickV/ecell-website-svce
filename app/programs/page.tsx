"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  GraduationCap,
  Handshake,
  Lightbulb,
  Network,
  Rocket,
  Scale,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Wallet,
  Wrench,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Mentorship",
    description:
      "Guidance from experienced mentors and industry professionals to help founders navigate their entrepreneurial journey.",
    icon: Users,
  },
  {
    number: "02",
    title: "Workspace",
    description:
      "Access to a supportive environment where aspiring entrepreneurs can collaborate, develop ideas, and work on their ventures.",
    icon: Building2,
  },
  {
    number: "03",
    title: "Business Development",
    description:
      "Support in developing business models, identifying opportunities, and building a foundation for sustainable growth.",
    icon: TrendingUp,
  },
  {
    number: "04",
    title: "Funding Support",
    description:
      "Guidance on funding opportunities and connecting promising ventures with potential funding avenues.",
    icon: Wallet,
  },
  {
    number: "05",
    title: "Legal Support",
    description:
      "Assistance in understanding legal requirements and the foundational considerations involved in setting up a venture.",
    icon: Scale,
  },
  {
    number: "06",
    title: "Networking",
    description:
      "Opportunities to connect with entrepreneurs, mentors, industry professionals, and the wider startup ecosystem.",
    icon: Network,
  },
];

const incubationStages = [
  {
    number: "01",
    title: "Application & Selection",
    description:
      "Entrepreneurs submit their ideas and applications for evaluation and selection.",
  },
  {
    number: "02",
    title: "Onboarding",
    description:
      "Selected ventures are introduced to the incubation ecosystem and its available support.",
  },
  {
    number: "03",
    title: "Development Phase",
    description:
      "Founders work on developing their ideas, business models, and initial solutions.",
  },
  {
    number: "04",
    title: "Testing & Iteration",
    description:
      "Ideas and solutions are refined through testing, feedback, and continuous improvement.",
  },
  {
    number: "05",
    title: "Scaling Preparation",
    description:
      "Ventures prepare for their next stage of growth and explore opportunities to scale.",
  },
  {
    number: "06",
    title: "Graduation",
    description:
      "Graduating ventures move forward with the experience and foundation developed during incubation.",
  },
];

const workshops = [
  {
    number: "01",
    title: "Pitch Perfect Workshop",
    date: "February 2024",
    image: "/events/ptchperfect.jpg",
    category: "Workshop",
    description:
      "An interactive workshop focused on the art of pitching, featuring Gurunathraj E, Founder of Metal Protection (EPIC).",
  },
  {
    number: "02",
    title: "E-Lobby Webinar",
    subtitle: "LinkedIn Profile Building",
    date: "February 2024",
    image: "/events/social-media-outreach.png",
    category: "Webinar",
    description:
      "A session on building a professional LinkedIn presence, led by E-Cell executive member Subash.",
  },
  {
    number: "03",
    title: "Technology Transfer Workshop",
    date: "September 2025",
    image: "/events/technology-transfer-workshop-collage.png",
    category: "Workshop",
    description:
      "A workshop featuring Sarabesh Sriram, Founder & Partner of Stacia Corp.",
  },
  {
    number: "04",
    title: "IIT Madras EDD Cohort",
    subtitle: "Growth Track",
    date: "April 2024",
    image: "/events/iitmadras.jpg",
    category: "Collaborative Program",
    description:
      "A collaborative growth-track program conducted in association with IIT Madras.",
  },
];

const competitions = [
  {
    number: "01",
    title: "Startup Surge '25",
    image: "/events/startup-surge-25-event-collage.png",
    category: "Pitching Event",
    description:
      "A pitching event that brought student entrepreneurs before judges from Ashok Leyland, Zoho Commerce, and Entrepreneurs of Madras.",
  },
  {
    number: "02",
    title: "Entrepreneurship Pitching League",
    subtitle: "EPL",
    image: "/events/epl.jpg",
    category: "Competition",
    description:
      "An entrepreneurship pitching competition conducted as part of the Highways college fest.",
  },
  {
    number: "03",
    title: "Calibration Series",
    image: "/events/calibration-25-collage.png",
    category: "Competition Series",
    description:
      "A series of entrepreneurial challenges featuring Pitch Wars, Decode X, Roast Tank, and Startup Showdown.",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const revealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={revealVariants}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="font-mono text-xs tracking-wider text-[#F26A36]">
        {number}
      </span>

      <span className="h-px w-8 bg-[#F26A36]/50" />

      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        {children}
      </span>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
}) {
  return (
    <div className="mb-14 grid gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
      <div>
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F26A36]">
          {eyebrow}
        </p>

        <h2 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </div>

      <p className="max-w-xl text-base leading-8 text-muted-foreground lg:justify-self-end">
        {description}
      </p>
    </div>
  );
}

function EventCard({
  event,
}: {
  event: (typeof workshops)[number];
}) {
  return (
    <motion.article
      variants={revealVariants}
      className="group min-w-0"
    >
      <Link
        href="/events"
        className="block"
        aria-label={`Explore ${event.title}`}
      >
        <div className="relative mb-6 aspect-[5/4] overflow-hidden rounded-sm border border-border bg-muted">
          <Image
            src={event.image}
            alt={event.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

          <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/35 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
            {event.category}
          </span>

          <span className="absolute bottom-4 right-4 flex size-10 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white transition-all duration-300 group-hover:border-[#F26A36] group-hover:bg-[#F26A36]">
            <ArrowUpRight size={18} />
          </span>
        </div>

        <div className="mb-3 flex items-center gap-3">
          <span className="font-mono text-xs text-[#F26A36]">
            {event.number}
          </span>
          <span className="h-px flex-1 bg-border" />
          <span className="text-xs text-muted-foreground">
            {event.date}
          </span>
        </div>

        <h3 className="text-xl font-semibold leading-snug tracking-tight text-foreground transition-colors duration-300 group-hover:text-[#F26A36]">
          {event.title}
        </h3>

        {"subtitle" in event && event.subtitle && (
          <p className="mt-1 text-sm text-muted-foreground">
            {event.subtitle}
          </p>
        )}

        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {event.description}
        </p>
      </Link>
    </motion.article>
  );
}

export default function ProgramsPage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <main
      id="main-content"
      className="page-container relative min-h-screen overflow-hidden bg-background text-foreground topographic-bg"
    >
      {/* HERO */}
      <section className="relative flex min-h-[78vh] items-center border-b border-border px-5 py-28 sm:px-10 lg:min-h-[82vh] lg:px-16">
        <div className="pointer-events-none absolute right-[-12%] top-[5%] size-[420px] rounded-full bg-[#F26A36]/[0.07] blur-[130px]" />

        <div className="relative mx-auto w-full max-w-7xl">
          <Reveal>
            <div className="mb-8 flex items-center gap-3">
              <span className="size-2 rounded-full bg-[#F26A36]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                E-Cell SVCE / What We Do
              </span>
            </div>
          </Reveal>

          <div className="grid items-end gap-12 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <motion.h1
                initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="max-w-5xl text-[clamp(3.8rem,10vw,9rem)] font-semibold leading-[0.88] tracking-[-0.075em]"
              >
                FROM
                <br />
                LEARNING
                <br />
                <span className="text-[#F26A36]">TO LAUNCH.</span>
              </motion.h1>
            </div>

            <Reveal delay={0.15} className="lg:pb-3">
              <div className="max-w-md lg:ml-auto">
                <div className="mb-6 h-px w-16 bg-[#F26A36]" />

                <p className="text-lg leading-8 text-muted-foreground">
                  E-Cell SVCE runs structured programs to support students at
                  every stage of their entrepreneurial journey — from learning
                  to building to launching.
                </p>

                <a
                  href="#minor-degree"
                  className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-foreground transition-colors hover:text-[#F26A36]"
                >
                  Explore our programs
                  <ArrowDown size={16} />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.25}>
            <div className="mt-20 grid grid-cols-2 border-y border-border sm:grid-cols-4">
              {[
                { number: "01", label: "Learn" },
                { number: "02", label: "Build" },
                { number: "03", label: "Connect" },
                { number: "04", label: "Launch" },
              ].map((item) => (
                <div
                  key={item.number}
                  className="flex items-center gap-3 border-r border-border py-5 last:border-r-0 sm:px-5"
                >
                  <span className="font-mono text-xs text-[#F26A36]">
                    {item.number}
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* MINOR DEGREE */}
      <section
        id="minor-degree"
        className="scroll-mt-24 border-b border-border px-5 py-24 sm:px-10 lg:px-16 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <SectionLabel number="01">Academic pathway</SectionLabel>

          <div className="grid gap-14 lg:grid-cols-[1fr_0.85fr] lg:items-center">
            <Reveal>
              <div className="relative">
                <div className="mb-8 flex size-16 items-center justify-center rounded-full border border-[#F26A36]/30 bg-[#F26A36]/[0.08] text-[#F26A36]">
                  <GraduationCap size={30} strokeWidth={1.5} />
                </div>

                <h2 className="max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
                  Minor Degree in
                  <span className="text-[#F26A36]"> Entrepreneurship.</span>
                </h2>

                <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground">
                  An academic pathway designed to introduce students to
                  entrepreneurship and help them develop an understanding of
                  how ideas can evolve into ventures.
                </p>

                <Link
                  href="/contact"
                  className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#F26A36] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#df5928] hover:shadow-lg hover:shadow-[#F26A36]/20"
                >
                  Get in touch
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="relative overflow-hidden rounded-sm border border-border bg-card p-7 sm:p-10">
                <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full border border-[#F26A36]/10" />
                <div className="pointer-events-none absolute -right-8 -top-8 size-40 rounded-full border border-[#F26A36]/10" />

                <div className="relative">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F26A36]">
                    Program details
                  </p>

                  <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                    Entrepreneurship Promotion & Incubation Center
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-muted-foreground">
                    The EPIC initiative provides an entrepreneurship-focused
                    learning opportunity for eligible SVCE students.
                  </p>

                  <div className="my-8 h-px bg-border" />

                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-[#F26A36]/10 text-[#F26A36]">
                        <Users size={17} />
                      </div>
                      <div>
                        <p className="font-semibold">Who can participate?</p>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                          Eligible students of Sri Venkateswara College of
                          Engineering.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-[#F26A36]/10 text-[#F26A36]">
                        <BookOpen size={17} />
                      </div>
                      <div>
                        <p className="font-semibold">Academic focus</p>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                          Entrepreneurship education and practical
                          understanding of venture creation.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-[#F26A36]/10 text-[#F26A36]">
                        <Target size={17} />
                      </div>
                      <div>
                        <p className="font-semibold">Intended audience</p>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                          Pre-final year students.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* INCUBATION CENTER */}
      <section
        id="incubation"
        className="scroll-mt-24 border-b border-border px-5 py-24 sm:px-10 lg:px-16 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <SectionLabel number="02">Startup support</SectionLabel>

          <SectionHeading
            eyebrow="Ideas deserve a place to grow"
            title={
              <>
                Building ventures.
                <br />
                <span className="text-[#F26A36]">Not just ideas.</span>
              </>
            }
            description="The Incubation Center supports aspiring entrepreneurs as they work towards turning ideas into viable ventures, with a focus on MSME development."
          />

          <Reveal>
            <div className="mb-16 flex flex-col gap-6 border-y border-border py-7 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex size-12 items-center justify-center rounded-full bg-[#F26A36]/10 text-[#F26A36]">
                  <Building2 size={23} />
                </div>
                <div>
                  <p className="font-semibold">Incubation Center</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Entrepreneurship and MSME-focused support
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#F26A36]"
              >
                Connect with us
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </Reveal>

          <Reveal>
            <div className="mb-7 flex items-center justify-between">
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                What we support
              </h3>
              <span className="hidden font-mono text-xs text-muted-foreground sm:block">
                06 SUPPORT AREAS
              </span>
            </div>
          </Reveal>

          <motion.div
            variants={containerVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <motion.article
                  key={service.number}
                  variants={revealVariants}
                  className="group bg-background p-7 transition-colors duration-300 hover:bg-card sm:p-8"
                >
                  <div className="mb-9 flex items-center justify-between">
                    <span className="font-mono text-xs text-[#F26A36]">
                      {service.number}
                    </span>

                    <Icon
                      size={22}
                      strokeWidth={1.5}
                      className="text-muted-foreground transition-colors duration-300 group-hover:text-[#F26A36]"
                    />
                  </div>

                  <h4 className="text-xl font-semibold tracking-tight">
                    {service.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {service.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>

          {/* INCUBATION PROCESS */}
          <div className="mt-28">
            <SectionLabel number="02 / B">The journey</SectionLabel>

            <SectionHeading
              eyebrow="From application to graduation"
              title={
                <>
                  Six stages.
                  <br />
                  <span className="text-[#F26A36]">One journey forward.</span>
                </>
              }
              description="A structured incubation journey that takes ventures through selection, development, refinement, and preparation for growth."
            />

            <div className="relative">
              <div className="absolute bottom-8 left-[17px] top-8 w-px bg-border sm:left-1/2 sm:-translate-x-1/2" />

              <div className="space-y-5 sm:space-y-0">
                {incubationStages.map((stage, index) => {
                  const isRight = index % 2 === 1;

                  return (
                    <Reveal key={stage.number}>
                      <div className="relative grid grid-cols-[36px_1fr] gap-5 sm:grid-cols-[1fr_60px_1fr] sm:gap-4">
                        <div
                          className={`relative z-10 flex size-9 items-center justify-center rounded-full border border-[#F26A36]/50 bg-background text-[11px] font-semibold text-[#F26A36] sm:col-start-2 sm:row-start-1 sm:mx-auto ${
                            isRight ? "sm:col-start-2" : ""
                          }`}
                        >
                          {stage.number}
                        </div>

                        <div
                          className={`rounded-sm border border-border bg-card p-6 transition-colors duration-300 hover:border-[#F26A36]/40 sm:row-start-1 sm:p-7 ${
                            isRight
                              ? "sm:col-start-3"
                              : "sm:col-start-1 sm:text-right"
                          }`}
                        >
                          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F26A36]">
                            Stage {stage.number}
                          </p>

                          <h4 className="text-lg font-semibold tracking-tight">
                            {stage.title}
                          </h4>

                          <p className="mt-2 text-sm leading-7 text-muted-foreground">
                            {stage.description}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORKSHOPS & FOUNDER SESSIONS */}
      <section
        id="workshops"
        className="scroll-mt-24 border-b border-border px-5 py-24 sm:px-10 lg:px-16 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <SectionLabel number="03">Learning through experience</SectionLabel>

          <SectionHeading
            eyebrow="Workshops & founder sessions"
            title={
              <>
                Learn from
                <br />
                <span className="text-[#F26A36]">those who build.</span>
              </>
            }
            description="Workshops, webinars, and founder interactions give students opportunities to learn from practical experiences and engage with the entrepreneurial ecosystem."
          />

          <Reveal>
            <div className="mb-10 flex items-center justify-between border-y border-border py-5">
              <p className="text-sm font-medium text-foreground">
                Selected sessions & highlights
              </p>
              <Link
                href="/events"
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F26A36]"
              >
                All events
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </Reveal>

          <motion.div
            variants={containerVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
          >
            {workshops.map((event) => (
              <EventCard key={event.number} event={event} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* STARTUP CHALLENGES */}
      <section
        id="challenges"
        className="scroll-mt-24 border-b border-border px-5 py-24 sm:px-10 lg:px-16 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <SectionLabel number="04">Build. Compete. Launch.</SectionLabel>

          <SectionHeading
            eyebrow="Startup challenges & competitions"
            title={
              <>
                Put your
                <br />
                <span className="text-[#F26A36]">ideas to the test.</span>
              </>
            }
            description="Entrepreneurship challenges and pitching competitions encourage students to think critically, validate ideas, and present solutions to real-world problems."
          />

          {/* FEATURED HACKATHON */}
          <Reveal>
            <article className="group relative mb-14 grid overflow-hidden border border-border bg-card lg:grid-cols-[1.1fr_0.9fr]">
              <div className="relative min-h-[280px] overflow-hidden lg:min-h-[490px]">
                <Image
                  src="/events/msme-idea-hackathon-5.png"
                  alt="MSME Idea Hackathon"
                  fill
                  priority={false}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <span className="absolute left-6 top-6 rounded-full border border-white/30 bg-black/40 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                  Featured initiative
                </span>
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <div className="mb-7 flex items-center gap-3">
                  <span className="font-mono text-xs text-[#F26A36]">
                    01 / FEATURED
                  </span>
                  <span className="h-px flex-1 bg-border" />
                  <Award size={20} className="text-[#F26A36]" />
                </div>

                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F26A36]">
                  MSME Idea Hackathon
                </p>

                <h3 className="text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
                  Turning student ideas into opportunities.
                </h3>

                <p className="mt-6 text-sm leading-8 text-muted-foreground">
                  An annual government-backed hackathon that provides a
                  platform for students to develop and present innovative
                  ideas.
                </p>

                <div className="my-8 border-l-2 border-[#F26A36] pl-5">
                  <p className="text-4xl font-semibold tracking-[-0.05em] text-[#F26A36]">
                    18
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    SVCE proposals forwarded for incubation in the 4.0 edition.
                  </p>
                </div>

                <div className="mt-auto flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <CheckCircle2 size={15} className="text-[#F26A36]" />
                  MSME Idea Hackathon 4.0 highlight
                </div>
              </div>
            </article>
          </Reveal>

          {/* OTHER COMPETITIONS */}
          <Reveal>
            <div className="mb-9 flex items-center justify-between">
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                More ways to compete
              </h3>
              <span className="hidden font-mono text-xs text-muted-foreground sm:block">
                COMPETITIONS / 02—04
              </span>
            </div>
          </Reveal>

          <motion.div
            variants={containerVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            {competitions.map((event) => (
              <EventCard key={event.number} event={event} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden px-5 py-28 sm:px-10 lg:px-16 lg:py-36">
        <div className="pointer-events-none absolute -right-32 top-0 size-[420px] rounded-full bg-[#F26A36]/[0.08] blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <div className="mb-7 flex items-center gap-3">
                  <span className="size-2 rounded-full bg-[#F26A36]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    Your next step starts here
                  </p>
                </div>

                <h2 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-6xl lg:text-8xl">
                  READY TO
                  <br />
                  GET <span className="text-[#F26A36]">INVOLVED?</span>
                </h2>

                <p className="mt-8 max-w-xl text-base leading-8 text-muted-foreground">
                  Whether you have an idea, want to learn, or simply want to
                  explore entrepreneurship, there is a place for you at E-Cell
                  SVCE.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-between gap-8 rounded-full bg-[#F26A36] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#df5928] hover:shadow-lg hover:shadow-[#F26A36]/20"
                >
                  Join E-Cell
                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

                <Link
                  href="/events"
                  className="group inline-flex items-center justify-between gap-8 rounded-full border border-border px-7 py-4 text-sm font-semibold text-foreground transition-all duration-300 hover:border-[#F26A36] hover:text-[#F26A36]"
                >
                  Explore Events
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}