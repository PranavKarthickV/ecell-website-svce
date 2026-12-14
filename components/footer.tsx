
import Link from "next/link";
import Image from "next/image";
import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

const socialLinks = [
  {
    icon: MessageCircle,
    href: "https://chat.whatsapp.com/Gf3tw3YTHLwLpiOtGofj1Q",
    label: "WhatsApp",
    color: "hover:text-green-500",
  },
  {
    icon: Instagram,
    href: "https://www.instagram.com/ecell.svce?igshid=YmMyMTA2M2Y%3D",
    label: "Instagram",
    color: "hover:text-pink-500",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/company/e-cell-svce/",
    label: "LinkedIn",
    color: "hover:text-blue-500",
  },
];

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Events", href: "/events" },
  { label: "Ecosystem", href: "/ecosystem" },
  { label: "Team", href: "/team" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const Footer = () => {
  return (
    <footer className="relative isolate overflow-hidden border-t border-border bg-card pb-8 pt-16 text-foreground transition-colors duration-300 md:pt-20">
      {/* Brand accent */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 h-[2px] w-1/3 bg-gradient-to-r from-[var(--color-orange)] to-transparent"
      />

      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[360px] w-[360px] rounded-full bg-[var(--color-orange)]/[0.045] blur-[120px]"
      />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 gap-12 border-b border-border pb-14 md:grid-cols-12 md:gap-8 lg:gap-16 lg:pb-16">
          {/* Brand and mission */}
          <div className="space-y-6 md:col-span-5">
            <Link
              href="/"
              aria-label="E-Cell SVCE home"
              className="group inline-flex items-center gap-3"
            >
              <div className="relative h-11 w-11 shrink-0 transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105">
                <Image
                  src="/logo.png"
                  alt="E-Cell SVCE Logo"
                  fill
                  sizes="44px"
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col">
                <span className="text-xl font-black tracking-wider text-foreground">
                  E-CELL{" "}
                  <span className="text-[var(--color-orange)]">SVCE</span>
                </span>

                <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                  Chennai Campus
                </span>
              </div>
            </Link>

            <p className="max-w-md text-sm leading-7 text-muted-foreground">
              Empowering the next generation of visionary founders through
              innovation, mentorship, and world-class incubation.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3 pt-1">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit our ${social.label}`}
                    className={`group flex h-11 w-11 items-center justify-center border border-border bg-background text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-orange)]/40 hover:bg-[var(--color-orange)]/[0.08] ${social.color}`}
                  >
                    <Icon className="h-[17px] w-[17px] transition-transform duration-300 group-hover:scale-110" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--color-orange)]">
              <span className="h-[2px] w-5 bg-[var(--color-orange)]" />
              Navigation
            </h3>

            <ul className="grid grid-cols-2 gap-x-5 gap-y-4 md:grid-cols-1">
              {navigationLinks.map((link, index) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-xs font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground"
                  >
                    <span className="font-mono text-[9px] text-muted-foreground/50 transition-colors group-hover:text-[var(--color-orange)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}

              <li className="col-span-2 md:col-span-1">
                <a
                  href="https://e-cell-builders-guild.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-xs font-medium text-muted-foreground transition-colors duration-300 hover:text-[var(--color-orange)]"
                >
                  <span className="font-mono text-[9px] text-muted-foreground/50">
                    09
                  </span>

                  Builders Guild

                  <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--color-orange)]">
              <span className="h-[2px] w-5 bg-[var(--color-orange)]" />
              Get in touch
            </h3>

            <div className="space-y-6">
              {/* Address */}
              <div className="group flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-border bg-background text-[var(--color-blue)] transition-all duration-300 group-hover:border-[var(--color-blue)]/40 group-hover:bg-[var(--color-blue)]/[0.08]">
                  <MapPin className="h-4 w-4" />
                </div>

                <div>
                  <span className="mb-2 block text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    Our campus
                  </span>

                  <p className="text-xs leading-6 text-muted-foreground">
                    Sri Venkateswara College of Engineering
                    <br />
                    Pennalur Village, Sriperumbudur Tk
                    <br />
                    Tamil Nadu, India 602117
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="group flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-border bg-background text-[var(--color-blue)] transition-all duration-300 group-hover:border-[var(--color-blue)]/40 group-hover:bg-[var(--color-blue)]/[0.08]">
                  <Mail className="h-4 w-4" />
                </div>

                <div>
                  <span className="mb-1 block text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    Email us
                  </span>

                  <a
                    href="mailto:ecell@svce.ac.in"
                    className="text-xs font-semibold text-foreground transition-colors duration-300 hover:text-[var(--color-orange)]"
                  >
                    ecell@svce.ac.in
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-[10px] font-medium tracking-wide text-muted-foreground">
            © {new Date().getFullYear()} E-CELL SVCE. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.18em]">
            <span className="text-muted-foreground">Think.</span>
            <span className="text-muted-foreground">Build.</span>
            <span className="text-[var(--color-orange)]">Launch.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
