
"use client"

import type { ReactNode } from "react"
import { X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface ServiceModalProps {
  isOpen: boolean
  onClose: () => void
  service: {
    title: string
    icon: ReactNode
    description: string
    details: string
    features: string[]
  }
}

export default function ServiceModal({
  isOpen,
  onClose,
  service,
}: ServiceModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-[2rem] border border-border bg-card p-6 text-foreground shadow-[0_25px_60px_rgba(0,0,0,0.35)] transition-colors duration-300 md:p-8"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border pb-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F26A36]/20 bg-[#F26A36]/10 text-[#F26A36]">
                  {service.icon}
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F26A36]">
                    Program Overview
                  </span>

                  <h3
                    id="service-modal-title"
                    className="text-xl font-black text-foreground md:text-2xl"
                  >
                    {service.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-border bg-muted/50 p-2.5 text-muted-foreground transition-colors hover:border-[#F26A36]/40 hover:bg-[#F26A36]/10 hover:text-[#F26A36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F26A36]"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content */}
            <div className="space-y-6 py-6">
              <p className="text-base font-medium leading-relaxed text-foreground">
                {service.description}
              </p>

              <div className="rounded-2xl border border-border bg-muted/40 p-5">
                <h4 className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-blue)]">
                  Program Details
                </h4>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {service.details}
                </p>
              </div>

              <div>
                <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-blue)]">
                  Key Offerings & Highlights
                </h4>

                <ul className="space-y-3">
                  {service.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F26A36]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center gap-3 border-t border-border pt-6">
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-2xl bg-[#F26A36] px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-lg shadow-[#F26A36]/15 transition-all hover:bg-[#D95728] hover:shadow-[#F26A36]/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F26A36]"
              >
                Close Overview
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
