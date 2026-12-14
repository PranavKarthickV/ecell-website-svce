
"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Mail,
  MapPin,
  MessageCircle,
  Instagram,
  Linkedin,
  ArrowUpRight,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import ParticleDriftBackground from "@/components/ui/ParticleDriftBackground";

const communityLinks = [
  {
    name: "WhatsApp Community",
    description:
      "Join our community for real-time updates, announcements and venture news.",
    link: "https://chat.whatsapp.com/Gf3tw3YTHLwLpiOtGofj1Q",
    icon: MessageCircle,
    label: "COMMUNITY",
  },
  {
    name: "Instagram",
    description:
      "Explore event highlights, founder stories and moments from our ecosystem.",
    link: "https://www.instagram.com/ecell.svce?igshid=YmMyMTA2M2Y%3D",
    icon: Instagram,
    label: "SOCIAL",
  },
  {
    name: "LinkedIn",
    description:
      "Connect with our professional network and discover collaboration opportunities.",
    link: "https://www.linkedin.com/company/e-cell-svce/",
    icon: Linkedin,
    label: "PROFESSIONAL",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function ContactPage() {
  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion === true;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    if (errorMessage) setErrorMessage("");
    if (isSubmitted) setIsSubmitted(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      // Replace this simulation with your actual API endpoint.
      await new Promise((resolve) => setTimeout(resolve, 800));

      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch {
      setErrorMessage(
        "Something went wrong. Please try again or email us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-all duration-200 focus:border-[#F26A36] focus:ring-2 focus:ring-[#F26A36]/10";

  return (
    <main className="page-container relative min-h-screen overflow-x-hidden bg-background text-foreground">

      {/* HERO */}
      <section className="relative flex min-h-[580px] items-end overflow-hidden border-b border-border px-6 pb-16 pt-36 sm:px-10 md:min-h-[650px] md:px-16 md:pb-24">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <ParticleDriftBackground
            opacity={0.22}
            speed={0.3}
            density={0.5}
            size={0.8}
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(242,106,54,0.10),transparent_38%)]"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/20 to-background"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-9 bg-[#F26A36]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#F26A36]">
                CONTACT / E-CELL SVCE
              </span>
            </div>

            <h1 className="max-w-5xl text-[clamp(3.5rem,10vw,9rem)] font-black leading-[0.84] tracking-[-0.075em]">
              LET&apos;S START
              <br />
              <span className="text-[#F26A36]">A CONVERSATION.</span>
            </h1>

            <div className="mt-10 flex flex-col justify-between gap-8 border-t border-border pt-6 md:flex-row md:items-end">
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Every meaningful collaboration begins somewhere. Have an idea,
                a question, or an opportunity? We&apos;d love to hear from you.
              </p>

              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-[#F26A36]" />
                WE&apos;RE LISTENING
              </div>
            </div>
          </motion.div>
        </div>

        <div className="pointer-events-none absolute right-8 top-40 hidden select-none text-[180px] font-black leading-none tracking-tighter text-foreground/[0.025] lg:block">
          08
        </div>
      </section>

      {/* CONTACT DETAILS + FORM */}
      <section className="px-6 py-24 sm:px-10 md:px-16 md:py-32">
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.28em] text-[#F26A36]">
                01 / GET IN TOUCH
              </p>
              <h2 className="max-w-2xl text-4xl font-black leading-[0.95] tracking-[-0.055em] sm:text-5xl md:text-6xl">
                GOOD THINGS
                <br />
                <span className="text-muted-foreground">START WITH A HELLO.</span>
              </h2>
            </div>

            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Whether you&apos;re a student, founder, mentor or organisation,
              there&apos;s a place for you in our ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">

            {/* LEFT: CONTACT INFORMATION */}
            <div className="space-y-12 lg:col-span-5">

              {/* EMAIL */}
              <div className="border-t border-border pt-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#F26A36]">
                    01 / EMAIL
                  </span>
                  <Mail className="h-5 w-5 text-muted-foreground" />
                </div>

                <h3 className="mb-3 text-2xl font-bold tracking-tight">
                  Direct Contact
                </h3>

                <a
                  href="mailto:ecell@svce.ac.in"
                  className="group inline-flex items-center gap-2 text-lg font-medium text-muted-foreground transition-colors hover:text-[#F26A36] sm:text-xl"
                >
                  ecell@svce.ac.in
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </div>

              {/* LOCATION */}
              <div className="border-t border-border pt-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#F26A36]">
                    02 / LOCATION
                  </span>
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                </div>

                <h3 className="mb-3 text-2xl font-bold tracking-tight">
                  Find Us Here
                </h3>

                <p className="max-w-sm text-sm leading-7 text-muted-foreground sm:text-base">
                  Sri Venkateswara College of Engineering
                  <br />
                  Pennalur Village, Sriperumbudur Tk
                  <br />
                  Tamil Nadu, India 602117
                </p>
              </div>

              {/* SOCIAL LINKS */}
              <div className="border-t border-border pt-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#F26A36]">
                    03 / OUR COMMUNITY
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground" />
                </div>

                <h3 className="mb-2 text-2xl font-bold tracking-tight">
                  Stay Connected.
                </h3>

                <p className="mb-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Follow our journey, meet the community and stay updated on
                  what&apos;s happening across E-Cell SVCE.
                </p>

                <div className="divide-y divide-border border-y border-border">
                  {communityLinks.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <motion.a
                        key={item.name}
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: reduceMotion ? 0 : -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{
                          duration: reduceMotion ? 0 : 0.4,
                          delay: reduceMotion ? 0 : index * 0.08,
                        }}
                        className="group flex items-center gap-4 py-5 transition-colors"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-muted transition-all duration-300 group-hover:border-[#F26A36]/40 group-hover:bg-[#F26A36]/10">
                          <Icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-[#F26A36]" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                            {item.label}
                          </p>
                          <h4 className="mt-1 text-base font-bold transition-colors group-hover:text-[#F26A36]">
                            {item.name}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            {item.description}
                          </p>
                        </div>

                        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F26A36]" />
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT: CONTACT FORM */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: reduceMotion ? 0 : 0.65 }}
                className="relative overflow-hidden border border-border bg-card p-6 sm:p-9 md:p-11"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-[#F26A36]/[0.045] blur-3xl"
                />

                <div className="relative z-10">
                  <div className="mb-10 flex items-start justify-between gap-4">
                    <div>
                      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#F26A36]">
                        02 / SEND US A MESSAGE
                      </p>
                      <h2 className="text-3xl font-black tracking-[-0.05em] sm:text-4xl">
                        What&apos;s on your mind?
                      </h2>
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                        Tell us a little about what you&apos;re looking for.
                        Our team would be happy to connect.
                      </p>
                    </div>

                    <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border text-[#F26A36] sm:flex">
                      <Send className="h-5 w-5" />
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {isSubmitted && (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mb-6 flex items-start gap-3 border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-600 dark:text-emerald-400"
                        role="status"
                      >
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                        <div>
                          <p className="font-bold">Thank you for reaching out!</p>
                          <p className="mt-1 text-xs opacity-80">
                            Your form passed the demo submission. Connect a
                            backend to receive messages from visitors.
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {errorMessage && (
                      <motion.div
                        key="error"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mb-6 flex items-center gap-3 border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-600 dark:text-rose-400"
                        role="alert"
                      >
                        <AlertCircle className="h-5 w-5 shrink-0" />
                        {errorMessage}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                      <div className="space-y-2">
                        <label
                          htmlFor="name"
                          className="block text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground"
                        >
                          Your Name <span className="text-[#F26A36]">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          className={inputClass}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="block text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground"
                        >
                          Email Address <span className="text-[#F26A36]">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className={inputClass}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="subject"
                        className="block text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground"
                      >
                        Subject / Topic
                      </label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Startup Incubation / Event Partnership"
                        className={inputClass}
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="block text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground"
                      >
                        Your Message <span className="text-[#F26A36]">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your idea, inquiry or collaboration opportunity..."
                        className={`${inputClass} resize-none`}
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
                        Fields marked with <span className="text-[#F26A36]">*</span> are required.
                      </p>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#F26A36] px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#df5928] hover:shadow-[0_12px_30px_rgba(242,106,54,0.2)] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                      >
                        {isSubmitting ? "Sending..." : "Send Message"}
                        {isSubmitting ? (
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        ) : (
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING STATEMENT */}
      <section className="border-t border-border px-6 py-24 sm:px-10 md:px-16 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-9">
              <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.28em] text-[#F26A36]">
                03 / YOUR NEXT CHAPTER
              </p>

              <h2 className="text-4xl font-black leading-[0.95] tracking-[-0.06em] sm:text-6xl md:text-7xl">
                HAVE AN IDEA?
                <br />
                <span className="text-[#F26A36]">LET&apos;S BUILD IT.</span>
              </h2>

              <p className="mt-7 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                From your first spark of curiosity to your next big venture,
                E-Cell SVCE is a place to learn, build, connect and launch.
                We look forward to hearing from you.
              </p>
            </div>

            <div className="md:col-span-3 md:flex md:justify-end">
              <a
                href="mailto:ecell@svce.ac.in"
                className="group inline-flex items-center gap-3 border-b border-[#F26A36] pb-3 text-xs font-bold uppercase tracking-[0.18em] transition-colors hover:text-[#F26A36]"
              >
                Start a Conversation
                <ArrowUpRight className="h-4 w-4 text-[#F26A36] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          <div className="mt-20 flex flex-col justify-between gap-3 border-t border-border pt-5 text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground sm:flex-row">
            <span>E-CELL / SVCE</span>
            <span>LEARN / BUILD / CONNECT / LAUNCH</span>
          </div>
        </div>
      </section>
    </main>
  );
}
