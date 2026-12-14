
import type React from "react"
import type { Metadata } from "next"
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google"

import { Toaster } from "@/components/ui/toaster"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import AIAssistant from "@/components/AIAssistant"
import PageTransition from "@/components/PageTransition";

import "./globals.css"

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-sans",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-heading",
})

export const metadata: Metadata = {
  title: {
    default: "E-cell SVCE | Entrepreneurship Cell",
    template: "%s | E-cell SVCE",
  },
  description:
    "The official hub for the Entrepreneurship Cell of Sri Venkateswara College of Engineering, fostering innovation and startup culture.",
  keywords: [
    "entrepreneurship",
    "E-cell",
    "SVCE",
    "startups",
    "innovation",
    "business",
    "engineering",
  ],
  authors: [
    {
      name: "E-cell SVCE",
      url: "https://ecell-website-svce.vercel.app",
    },
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ecell-website-svce.vercel.app",
    title: "E-cell SVCE | Entrepreneurship Cell",
    description: "Fostering the spirit of entrepreneurship at SVCE.",
    siteName: "E-cell SVCE",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "E-cell SVCE Logo and Banner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "E-cell SVCE | Entrepreneurship Cell",
    description: "Join the hub of innovation and startup culture at SVCE.",
    creator: "@ecellsvce",
    images: ["/twitter-image.png"],
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
  verification: {
    google: "ZgGe9C-HXqLHJExhXlQ8IS7nHLipeslwiHoQW_el9js",
  },
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans text-foreground antialiased",
          plusJakarta.variable,
          spaceGrotesk.variable
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col page-container">
            <Navbar />
              <div className="flex-1">
                <PageTransition>
                  {children}
                </PageTransition>
              </div>
            <Footer />
          </div>

          <AIAssistant />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
