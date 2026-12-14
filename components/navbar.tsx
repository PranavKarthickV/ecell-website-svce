
"use client"

import { useState, useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { useTheme } from "next-themes"

import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  MessageCircle,
  Instagram,
  Linkedin,
  Globe,
  ExternalLink,
  Sun,
  Moon,
} from "lucide-react"

import { motion, AnimatePresence } from "framer-motion"
import { Component } from "@/components/ui/animated-menu"

// ─── Programs dropdown items ────────────────────────────────────────────────

const programsItems = [
  { href: "/programs#minor-degree", label: "Minor Degree in Entrepreneurship" },
  { href: "/programs#incubation", label: "Incubation Center" },
  { href: "/programs#workshops", label: "Workshops & Founder Sessions" },
  { href: "/programs#challenges", label: "Startup Challenges" },
]

// ─── Ecosystem dropdown items ───────────────────────────────────────────────

const ecosystemItems = [
  {
    href: "https://e-cell-builders-guild.vercel.app/",
    label: "Builders Guild",
    external: true,
  },
  { href: "/alumni", label: "Alumni Entrepreneurs" },
  { href: "/ecosystem#founders", label: "Founders & Connections" },
  { href: "/ecosystem#mentors", label: "Mentors & Experts" },
  { href: "/ecosystem#industry", label: "Industry Network" },
]

// ─── Join E-Cell social links ───────────────────────────────────────────────

const joinLinks = [
  {
    label: "WhatsApp",
    href: "https://chat.whatsapp.com/Gf3tw3YTHLwLpiOtGofj1Q",
    icon: <MessageCircle size={15} className="text-green-500" />,
    color: "hover:bg-green-500/10 hover:text-green-500",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/ecell.svce?igshid=YmMyMTA2M2Y%3D",
    icon: <Instagram size={15} className="text-pink-500" />,
    color: "hover:bg-pink-500/10 hover:text-pink-500",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/e-cell-svce/",
    icon: <Linkedin size={15} className="text-blue-500" />,
    color: "hover:bg-blue-500/10 hover:text-blue-500",
  },
]

// ─── Navigation configuration ──────────────────────────────────────────────

type NavLink = {
  href: string
  label: string
  dropdown?: "programs" | "ecosystem"
}

const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs", dropdown: "programs" },
  { href: "/events", label: "Events" },
  { href: "/ecosystem", label: "Ecosystem", dropdown: "ecosystem" },
  { href: "/team", label: "Team" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
]

// ─── Shared styles ──────────────────────────────────────────────────────────

const dropdownPanelClass =
  "absolute top-full mt-4 w-64 rounded-2xl border border-border bg-popover text-popover-foreground p-2 shadow-2xl backdrop-blur-2xl overflow-hidden z-[200]"

const dropdownItemClass =
  "flex items-center justify-between px-4 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest text-muted-foreground transition-all hover:bg-muted hover:text-foreground"

// ─── Navbar ─────────────────────────────────────────────────────────────────

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [showJoin, setShowJoin] = useState(false)
  const [showPrograms, setShowPrograms] = useState(false)
  const [showEcosystem, setShowEcosystem] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)

  const pathname = usePathname()

  const { resolvedTheme, setTheme } = useTheme()

  const joinRef = useRef<HTMLDivElement>(null)
  const programsRef = useRef<HTMLDivElement>(null)
  const ecosystemRef = useRef<HTMLDivElement>(null)

  const isDark = resolvedTheme === "dark"

  // ─── Mount safely for theme hydration ───────────────────────────────────

  useEffect(() => {
    setMounted(true)
  }, [])

  // ─── Scroll and outside-click handling ─────────────────────────────────

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node

      if (joinRef.current && !joinRef.current.contains(target)) {
        setShowJoin(false)
      }

      if (programsRef.current && !programsRef.current.contains(target)) {
        setShowPrograms(false)
      }

      if (ecosystemRef.current && !ecosystemRef.current.contains(target)) {
        setShowEcosystem(false)
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu()
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleEscape)

    handleScroll()

    return () => {
      window.removeEventListener("scroll", handleScroll)
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [])

  // ─── Close all navigation menus ─────────────────────────────────────────

  const closeMenu = () => {
    setIsOpen(false)
    setShowJoin(false)
    setShowPrograms(false)
    setShowEcosystem(false)
  }

  // ─── Close menus after navigation ───────────────────────────────────────

  useEffect(() => {
    closeMenu()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  // ─── Active route detection ─────────────────────────────────────────────

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href)

  // ─── Theme switching ────────────────────────────────────────────────────

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark")
  }

  // ─── Shared theme toggle ────────────────────────────────────────────────

  const ThemeToggle = () => (
    <button
      type="button"
      onClick={toggleTheme}
      disabled={!mounted}
      aria-label={
        mounted
          ? `Switch to ${isDark ? "light" : "dark"} theme`
          : "Toggle color theme"
      }
      title={
        mounted
          ? `Switch to ${isDark ? "light" : "dark"} theme`
          : "Toggle color theme"
      }
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-all duration-300 hover:bg-muted hover:text-primary disabled:opacity-70"
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-4 w-4" />
        ) : (
          <Moon className="h-4 w-4" />
        )
      ) : (
        <Sun className="h-4 w-4" />
      )}
    </button>
  )

  // ─── Navigation link styles ─────────────────────────────────────────────

  const getNavClass = (active: boolean, open = false) =>
    `flex items-center gap-1 rounded-xl border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
      active || open
        ? "border-primary/20 bg-primary/10 text-primary"
        : "border-transparent text-muted-foreground hover:bg-muted hover:text-foreground"
    }`

  return (
    <div className="pointer-events-none fixed left-0 right-0 top-0 z-[100] px-4 py-5 md:px-12">

      {/* ─── Main Header ─────────────────────────────────────────────────── */}

      <header
        className={`pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-3 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          scrolled
            ? "rounded-3xl border border-border bg-background/90 px-5 py-3 shadow-2xl backdrop-blur-xl md:px-6"
            : "rounded-none bg-transparent px-2 py-2"
        }`}
      >

        {/* ─── Logo ─────────────────────────────────────────────────────── */}

        <Link
          href="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-3"
          aria-label="E-Cell SVCE Home"
        >
          <div
            className={`relative flex shrink-0 items-center justify-center rounded-xl transition-all duration-500 ${
              scrolled
                ? "h-9 w-9 bg-foreground/[0.06] p-1.5 md:h-10 md:w-10"
                : "h-11 w-11 bg-foreground/[0.06] p-1.5 md:h-12 md:w-12"
            }`}
          >
            <Image
              src="/logo.png"
              alt="E-Cell SVCE"
              fill
              priority
              sizes="48px"
              className="object-contain drop-shadow-sm brightness-0 dark:brightness-100"
            />
          </div>

          <div className="flex flex-col">
            <span
              className={`font-heading font-extrabold uppercase tracking-[0.2em] text-primary transition-all duration-500 ${
                scrolled ? "text-sm" : "text-base"
              }`}
            >
              E-Cell
            </span>

            <span className="font-sans text-[8px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
              SVCE Chennai
            </span>
          </div>
        </Link>

        {/* ─── Desktop Navigation ───────────────────────────────────────── */}

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 xl:flex"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href)

            // ─── Programs dropdown ───────────────────────────────────────

            if (link.dropdown === "programs") {
              return (
                <div
                  key={link.href}
                  className="relative"
                  ref={programsRef}
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={showPrograms}
                    onClick={() => {
                      setShowPrograms((value) => !value)
                      setShowEcosystem(false)
                      setShowJoin(false)
                    }}
                    className={getNavClass(active, showPrograms)}
                  >
                    <Component>{link.label}</Component>

                    <ChevronDown
                      className={`h-3 w-3 transition-transform duration-300 ${
                        showPrograms ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {showPrograms && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.97 }}
                        transition={{ duration: 0.18 }}
                        className={`${dropdownPanelClass} left-0`}
                      >
                        {programsItems.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={closeMenu}
                            className={dropdownItemClass}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            }

            // ─── Ecosystem dropdown ──────────────────────────────────────

            if (link.dropdown === "ecosystem") {
              return (
                <div
                  key={link.href}
                  className="relative"
                  ref={ecosystemRef}
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={showEcosystem}
                    onClick={() => {
                      setShowEcosystem((value) => !value)
                      setShowPrograms(false)
                      setShowJoin(false)
                    }}
                    className={getNavClass(active, showEcosystem)}
                  >
                    <Component>{link.label}</Component>

                    <ChevronDown
                      className={`h-3 w-3 transition-transform duration-300 ${
                        showEcosystem ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {showEcosystem && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.97 }}
                        transition={{ duration: 0.18 }}
                        className={`${dropdownPanelClass} left-0`}
                      >
                        {ecosystemItems.map((item) =>
                          item.external ? (
                            <a
                              key={item.href}
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={closeMenu}
                              className={dropdownItemClass}
                            >
                              {item.label}
                              <ExternalLink className="h-3 w-3 text-primary" />
                            </a>
                          ) : (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={closeMenu}
                              className={dropdownItemClass}
                            >
                              {item.label}
                            </Link>
                          )
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            }

            // ─── Regular navigation links ────────────────────────────────

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={getNavClass(active)}
              >
                <Component>{link.label}</Component>
              </Link>
            )
          })}
        </nav>

        {/* ─── Desktop Join E-Cell ───────────────────────────────────────── */}

        <div className="hidden shrink-0 items-center gap-3 xl:flex">

          <div className="relative" ref={joinRef}>
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={showJoin}
              onClick={() => {
                setShowJoin((value) => !value)
                setShowPrograms(false)
                setShowEcosystem(false)
              }}
              className={`flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-[9px] font-bold uppercase tracking-[0.2em] text-primary-foreground shadow-lg transition-all duration-300 hover:bg-primary/90 ${
                showJoin
                  ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                  : ""
              }`}
            >
              <Component>Join E-Cell</Component>

              <ChevronDown
                className={`h-3 w-3 transition-transform duration-300 ${
                  showJoin ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {showJoin && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                  className={`${dropdownPanelClass} right-0 w-56`}
                >
                  {joinLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-muted-foreground transition-all ${link.color}`}
                    >
                      <span className="flex items-center gap-3">
                        {link.icon}
                        {link.label}
                      </span>

                      <ExternalLink className="h-3 w-3 opacity-40" />
                    </a>
                  ))}

                  <Link
                    href="/contact"
                    onClick={closeMenu}
                    className="mt-2 flex items-center gap-3 border-t border-border px-4 py-3 pt-4 text-[9px] font-bold uppercase tracking-[0.2em] text-primary transition-colors hover:text-foreground"
                  >
                    <Globe size={12} />
                    Community Hub
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ─── Theme Toggle ──────────────────────────────────────────────── */}

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />

          {/* ─── Mobile Menu Button ─────────────────────────────────────── */}

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-primary transition-all hover:bg-muted xl:hidden"
            onClick={() => setIsOpen((value) => !value)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      {/* ─── Mobile Sidebar ───────────────────────────────────────────────── */}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="pointer-events-auto fixed inset-y-0 right-0 z-[150] flex w-full max-w-sm flex-col overflow-y-auto border-l border-border bg-background p-8 shadow-2xl sm:p-10"
          >
            {/* ─── Mobile Header ────────────────────────────────────────── */}

            <div className="mb-10 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-heading text-sm font-extrabold uppercase tracking-[0.2em] text-primary">
                  E-Cell SVCE
                </span>

                <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                  Navigation
                </span>
              </div>

              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* ─── Mobile Navigation Links ─────────────────────────────── */}

            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-5"
            >
              {navLinks.map((link, index) => {
                const active = isActive(link.href)

                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                  >
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className={`group flex items-center justify-between font-heading text-3xl font-extrabold tracking-tight transition-colors sm:text-4xl ${
                        active
                          ? "text-primary"
                          : "text-foreground hover:text-primary"
                      }`}
                    >
                      {link.label}

                      <ArrowUpRight className="h-5 w-5 -translate-x-2 translate-y-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" />
                    </Link>
                  </motion.div>
                )
              })}
            </nav>

            {/* ─── Mobile Footer ───────────────────────────────────────── */}

            <div className="mt-auto space-y-6 border-t border-border pt-8">

              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                Connect with E-Cell
              </p>

              {/* Social links */}

              <div className="grid grid-cols-3 gap-3">
                {joinLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="flex aspect-square items-center justify-center rounded-2xl border border-border bg-card text-muted-foreground transition-all hover:border-primary/40 hover:text-primary"
                  >
                    {link.icon}
                  </a>
                ))}
              </div>

              {/* Join CTA */}

              <Link
                href="/contact"
                onClick={closeMenu}
                className="block w-full rounded-2xl bg-primary py-4 text-center text-xs font-bold uppercase tracking-[0.25em] text-primary-foreground shadow-xl transition-colors hover:bg-primary/90"
              >
                Join E-Cell
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Navbar
