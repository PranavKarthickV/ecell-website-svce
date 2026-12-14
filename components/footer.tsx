
import Link from "next/link"
import Image from "next/image"
import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react"

const Footer = () => {
  const socialLinks = [
    {
      icon: <MessageCircle className="h-4 w-4 text-green-500" />,
      href: "https://chat.whatsapp.com/Gf3tw3YTHLwLpiOtGofj1Q",
      label: "WhatsApp",
    },
    {
      icon: <Instagram className="h-4 w-4 text-pink-500" />,
      href: "https://www.instagram.com/ecell.svce?igshid=YmMyMTA2M2Y%3D",
      label: "Instagram",
    },
    {
      icon: <Linkedin className="h-4 w-4 text-blue-500" />,
      href: "https://www.linkedin.com/company/e-cell-svce/",
      label: "LinkedIn",
    },
  ]

  const navigationLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Programs", href: "/programs" },
    { label: "Events", href: "/events" },
    { label: "Ecosystem", href: "/ecosystem" },
    { label: "Team", href: "/team" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ]

  return (
    <footer className="relative overflow-hidden border-t border-border bg-card pb-12 pt-20 text-foreground transition-colors duration-300">
      <div className="container relative z-10 mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 gap-12 border-b border-border pb-16 md:grid-cols-12 lg:gap-16">
          {/* Brand and Mission */}
          <div className="space-y-6 md:col-span-5">
            <Link
              href="/"
              className="group inline-flex items-center gap-3"
            >
              <div className="relative h-10 w-10">
                <Image
                  src="/logo.png"
                  alt="E-Cell SVCE Logo"
                  fill
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col">
                <span className="text-xl font-black tracking-wider text-foreground">
                  E-CELL{" "}
                  <span className="text-[#F26A36]">SVCE</span>
                </span>

                <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                  Chennai Campus
                </span>
              </div>
            </Link>

            <p className="max-w-md text-sm font-normal leading-relaxed text-muted-foreground">
              Empowering the next generation of visionary founders through
              innovation, mentorship, and world-class incubation.
            </p>

            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-[#F26A36]/40 hover:bg-[#F26A36]/10"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-6 md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-[#F26A36]">
              Navigation
            </h3>

            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block text-xs font-semibold tracking-wider text-muted-foreground transition-all duration-200 hover:translate-x-1 hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

              <li>
                <a
                  href="https://e-cell-builders-guild.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold tracking-wider text-muted-foreground transition-all duration-200 hover:translate-x-1 hover:text-[#F26A36]"
                >
                  Builders Guild ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6 md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-[#F26A36]">
              Contact Us
            </h3>

            <div className="space-y-5">
              <div className="group flex items-start gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-[var(--color-blue)] transition-all group-hover:border-[var(--color-blue)]/30 group-hover:bg-[var(--color-blue)]/10">
                  <MapPin className="h-4 w-4" />
                </div>

                <p className="text-xs font-medium leading-relaxed text-muted-foreground">
                  Sri Venkateswara College of Engineering
                  <br />
                  Pennalur Village, Sriperumbudur Tk
                  <br />
                  Tamil Nadu, India 602117
                </p>
              </div>

              <div className="group flex items-center gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-[var(--color-blue)] transition-all group-hover:border-[var(--color-blue)]/30 group-hover:bg-[var(--color-blue)]/10">
                  <Mail className="h-4 w-4" />
                </div>

                <a
                  href="mailto:ecell@svce.ac.in"
                  className="text-xs font-semibold text-muted-foreground transition-colors hover:text-[#F26A36]"
                >
                  ecell@svce.ac.in
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 text-center">
          <p className="text-xs font-normal text-muted-foreground">
            © {new Date().getFullYear()} E-CELL SVCE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
