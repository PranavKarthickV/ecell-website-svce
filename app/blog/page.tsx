
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays,
  ChevronDown,
  ArrowUpRight,
  X,
  Images,
} from "lucide-react";
import ParticleDriftBackground from "@/components/ui/ParticleDriftBackground";

type BlogPost = {
  date: Date;
  dateString: string;
  month: string;
  year: number;
  image: string;
  content: string;
};

const numStageOne = 50;
const numStageTwo = 205;
const totalImages = numStageOne + numStageTwo;

const monthsOrder = [
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
  "January",
];

function generateBlogPosts(): BlogPost[] {
  const startDate = new Date(2025, 3, 6);
  const endDate = new Date(2026, 0, 13);

  const totalDays =
    Math.ceil(
      (endDate.getTime() - startDate.getTime()) /
        (1000 * 60 * 60 * 24),
    ) + 1;

  const blogPosts: BlogPost[] = [];
  let imageIndex = 0;

  for (let i = 0; i < totalDays; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);

    if (date > endDate) break;

    const month = date.toLocaleString("en-US", {
      month: "long",
    });

    const day = date.getDate();
    const year = date.getFullYear();

    const image =
      imageIndex < numStageOne
        ? `/stage one/${imageIndex + 1}.png`
        : `/stage two/${imageIndex - numStageOne + 1}.png`;

    blogPosts.push({
      date,
      dateString: `${month} ${day}, ${year}`,
      month,
      year,
      image,
      content: `Official daily blog update & venture insight for SVCE E-Cell community archive - ${month} ${day}, ${year}.`,
    });

    imageIndex = (imageIndex + 1) % totalImages;
  }

  return blogPosts;
}

function groupPostsByMonth(posts: BlogPost[]) {
  const grouped: Record<string, BlogPost[]> = {};

  monthsOrder.forEach((month) => {
    grouped[month] = posts.filter(
      (post) => post.month === month,
    );
  });

  return grouped;
}

function ImageModal({
  src,
  alt,
  onClose,
}: {
  src: string;
  alt: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.img
          src={src}
          alt={alt}
          className="max-h-[88vh] max-w-[92vw] object-contain"
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.94, opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={(event) => event.stopPropagation()}
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close image"
          className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center border border-white/20 bg-white/10 text-white transition-colors hover:bg-[#F26A36]"
        >
          <X className="h-5 w-5" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}

export default function BlogPage() {
  const [openMonth, setOpenMonth] = useState<string | null>("April");
  const [selectedDay, setSelectedDay] = useState<{
    month: string;
    idx: number;
  } | null>(null);

  const [modalImg, setModalImg] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  const [postsByMonth, setPostsByMonth] =
    useState<Record<string, BlogPost[]> | null>(null);

  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const posts = generateBlogPosts();

    setBlogPosts(posts);
    setPostsByMonth(groupPostsByMonth(posts));
    setLoading(false);
  }, []);

  const activePost =
    selectedDay && postsByMonth
      ? postsByMonth[selectedDay.month]?.[selectedDay.idx]
      : null;

  const activePostNumber = activePost
    ? blogPosts.findIndex(
        (post) => post.dateString === activePost.dateString,
      ) + 1
    : 0;

  if (loading || !postsByMonth) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background text-foreground">
        <p className="animate-pulse text-xs font-bold uppercase tracking-[0.25em] text-[#F26A36]">
          Loading the archive...
        </p>
      </main>
    );
  }

  return (
    <main className="page-container min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border px-6 pb-20 pt-36 sm:px-10 sm:pt-44 md:px-16 lg:px-20">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <ParticleDriftBackground
            opacity={0.3}
            speed={0.3}
            density={0.45}
            size={0.8}
          />
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute -right-8 top-24 select-none font-heading text-[18rem] font-bold leading-none tracking-tighter text-foreground/[0.035] sm:text-[26rem]"
        >
          25
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 mx-auto max-w-[1440px]"
        >
          <div className="mb-12 flex flex-wrap items-center gap-3">
            <span className="h-2 w-2 bg-[#F26A36]" />

            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#F26A36]">
              E-CELL SVCE / JOURNAL
            </p>

            <span className="h-px w-10 bg-border" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Academic Year 2025–26
            </p>
          </div>

          <h1 className="max-w-6xl font-heading text-[clamp(3.6rem,10vw,9.5rem)] font-bold uppercase leading-[0.84] tracking-[-0.075em]">
            IDEAS.
            <br />
            INSIGHTS.
            <br />
            <span className="text-[#F26A36]">STORIES.</span>
          </h1>

          <div className="mt-14 flex flex-col justify-between gap-8 border-t border-border pt-7 md:flex-row md:items-end">
            <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              A collection of daily logs, milestones, and venture
              stories from the E-Cell SVCE community. Documenting
              the ideas, people, and experiences that move us forward.
            </p>

            <div className="flex items-center gap-4">
              <span className="font-heading text-5xl font-bold tracking-tighter">
                {String(blogPosts.length).padStart(3, "0")}
              </span>
              <span className="max-w-[100px] text-[9px] font-bold uppercase leading-relaxed tracking-[0.16em] text-muted-foreground">
                Archive entries
                <br />
                documented
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ARCHIVE */}
      <section className="px-6 py-20 sm:px-10 md:px-16 md:py-28 lg:px-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-14 flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#F26A36]">
                THE ARCHIVE / 01
              </p>

              <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-5xl">
                Explore the journal.
              </h2>

              <p className="mt-3 text-sm text-muted-foreground">
                April 6, 2025 — January 13, 2026
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <CalendarDays className="h-4 w-4 text-[#F26A36]" />
              10 months of stories
            </div>
          </div>

          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
            {/* MONTH DIRECTORY */}
            <aside className="min-w-0">
              <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  Browse by month
                </p>

                <span className="text-[10px] tabular-nums text-muted-foreground">
                  01 — 10
                </span>
              </div>

              <div className="space-y-1">
                {monthsOrder.map((month, index) => {
                  const posts = postsByMonth[month] ?? [];

                  if (!posts.length) return null;

                  const isOpen = openMonth === month;

                  return (
                    <div
                      key={month}
                      className="border-b border-border"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMonth(isOpen ? null : month);
                          setSelectedDay(null);
                        }}
                        aria-expanded={isOpen}
                        className={`group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors ${
                          isOpen
                            ? "text-[#F26A36]"
                            : "text-foreground hover:text-[#F26A36]"
                        }`}
                      >
                        <span className="flex items-center gap-5">
                          <span className="text-[10px] font-bold tabular-nums text-muted-foreground">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <span className="font-heading text-xl font-bold uppercase tracking-tight sm:text-2xl">
                            {month}{" "}
                            {month === "January" ? "2026" : "2025"}
                          </span>
                        </span>

                        <span className="flex items-center gap-4">
                          <span className="text-[10px] font-semibold tabular-nums text-muted-foreground">
                            {String(posts.length).padStart(2, "0")} POSTS
                          </span>

                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-300 ${
                              isOpen ? "rotate-180 text-[#F26A36]" : ""
                            }`}
                          />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="month-content"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="grid grid-cols-7 gap-2 pb-6 pt-2 sm:grid-cols-7">
                              {posts.map((post, idx) => {
                                const isSelected =
                                  selectedDay?.month === month &&
                                  selectedDay?.idx === idx;

                                return (
                                  <button
                                    key={post.dateString}
                                    type="button"
                                    aria-label={`View ${post.dateString}`}
                                    aria-pressed={isSelected}
                                    onClick={() =>
                                      setSelectedDay({ month, idx })
                                    }
                                    className={`flex aspect-square items-center justify-center border text-xs font-bold tabular-nums transition-all ${
                                      isSelected
                                        ? "border-[#F26A36] bg-[#F26A36] text-white"
                                        : "border-border bg-muted/30 text-muted-foreground hover:border-[#F26A36] hover:text-[#F26A36]"
                                    }`}
                                  >
                                    {post.date.getDate()}
                                  </button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* SELECTED ARTICLE */}
            <section className="min-w-0">
              <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  Selected entry
                </p>

                <Images className="h-4 w-4 text-[#F26A36]" />
              </div>

              <AnimatePresence mode="wait">
                {activePost ? (
                  <motion.article
                    key={activePost.dateString}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F26A36]">
                          {activePost.month} {activePost.year}
                        </p>

                        <h3 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                          {activePost.date.getDate()}
                          <span className="ml-2 text-muted-foreground">
                            /{" "}
                            {activePost.date.toLocaleString("en-US", {
                              month: "short",
                            })}
                          </span>
                        </h3>
                      </div>

                      <span className="border border-border px-3 py-2 text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                        Entry #{String(activePostNumber).padStart(3, "0")}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setModalImg({
                          src: activePost.image,
                          alt: `Blog ${activePost.dateString}`,
                        })
                      }
                      className="group relative block aspect-video w-full cursor-zoom-in overflow-hidden bg-muted"
                      aria-label={`View image for ${activePost.dateString}`}
                    >
                      <img
                        src={activePost.image}
                        alt={`Blog ${activePost.dateString}`}
                        className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.025]"
                      />

                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                          View full image
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </button>

                    <div className="mt-7 border-b border-border pb-7">
                      <p className="text-base leading-8 text-muted-foreground sm:text-lg">
                        {activePost.content}
                      </p>
                    </div>
                  </motion.article>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[350px] flex-col items-center justify-center border border-dashed border-border px-6 text-center"
                  >
                    <CalendarDays className="mb-5 h-8 w-8 text-[#F26A36]" />

                    <h3 className="font-heading text-2xl font-bold">
                      Pick a date.
                    </h3>

                    <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
                      Select a month and day to explore the corresponding
                      archive entry.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>
          </div>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="bg-[#F26A36] px-6 py-20 text-white sm:px-10 md:px-16 md:py-28 lg:px-20">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.25em] text-white/75">
              EVERY IDEA HAS A STORY
            </p>

            <h2 className="font-heading text-5xl font-bold uppercase leading-[0.9] tracking-[-0.06em] sm:text-6xl md:text-8xl">
              KEEP
              <br />
              BUILDING.
              <br />
              <span className="text-[#171717]">KEEP GROWING.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-white/85">
            Every milestone starts somewhere. Keep exploring, learning,
            and turning your ideas into something meaningful.
          </p>
        </div>
      </section>

      {modalImg && (
        <ImageModal
          src={modalImg.src}
          alt={modalImg.alt}
          onClose={() => setModalImg(null)}
        />
      )}
    </main>
  );
}
