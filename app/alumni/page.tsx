"use client"

import Image from "next/image"
import { useState, useMemo } from "react"
import {
  ArrowUpRight,
  Building2,
  GraduationCap,
  Users,
  Mail,
} from "lucide-react"
import { motion } from "framer-motion"

type Alumni = {
  id: number
  name: string
  position: string
  company: string
  period: string
  department?: string
  image?: string
  companyStarted?: string
  employees?: string
  turnover?: string
  companyBrief?: string
}

const alumni: Alumni[] = [
  { id: 1, name: "B Alagu Selvan", position: "CEO", company: "ChennaiBizz", period: "1988 – 1992", department: "CSE" },
  { id: 2, name: "T. V. Sivakumar", position: "CEO", company: "Ambalsoft InfoTech", period: "1988 – 1992", department: "CSE" },
  { id: 3, name: "Dr. Mallik Mahalingam", position: "Founder", company: "Springpath", period: "1987 - 1991", department: "CSE" },
  { id: 4, name: "Mr. Jigar Doshi", position: "Founder", company: "Cheeni Labs", period: "1989 – 1993", department: "CSE" },
  { id: 5, name: "S. Prashanth", position: "Founder", company: "Akmin Technologies", period: "1990 – 1994", department: "CSE" },
  { id: 6, name: "Mr. Jonathan Siddharth", position: "CEO", company: "Turing.com", period: "2001 – 2005", department: "CSE" },
  { id: 7, name: "G. Srikrishnan", position: "CEO", company: "Rocketlane", period: "2001 -2005", department: "CSE" },
  { id: 8, name: "T. Srinivasan", position: "Director", company: "Glosys Technology", period: "2002 -2004", department: "CSE" },
  { id: 9, name: "Dr. Doreen Hephzibah Miriam", position: "Director", company: "CIRF", period: "2004 -2006", department: "CSE" },
  { id: 10, name: "Mr. Gautham Shankar", position: "Co-Founder", company: "SmokyBeaker Labs", period: "2008 –2012", department: "CSE" },
  { id: 11, name: "Mr. Praveen Sekar", position: "Vice President", company: "Torus Innovations", period: "2009 – 2013", department: "CSE" },
  { id: 12, name: "Ms. Shwetha Lakshmanan", position: "Founder", company: "Stitch & Turn", period: "2010 - 2014", department: "CSE" },
  { id: 13, name: "Mr. Premdas VGP", position: "CEO", company: "VGP Universal Kingdom", period: "2003-2007", department: "EEE" },
  { id: 14, name: "Mr.Karunakaran", position: "CEO", company: "Prodigy Group of Companies", period: "1987-1991", department: "ECE" },
  { id: 15, name: "Mr.Arun Bhikshesvaran", position: "CEO", company: "Radisys Corporation", period: "1987-1991", department: "ECE" },
  { id: 16, name: "Mr.Pravin Shekar", position: "Interim CEO", company: "ESOMAR", period: "1992-1996", department: "ECE" },
  { id: 17, name: "Mr.Udeep.B", position: "CEO", company: "Mayajaal Entertainment Ltd", period: "2010-2014", department: "ECE" },
  { id: 18, name: "Mr.Ramanathan Srinivasan", position: "Director", company: "Trontion E Automotive Ltd", period: "1991-1995", department: "ECE" },
  { id: 19, name: "Ms.Sowmya Mahadevan", position: "COO", company: "Exeter Premedia Services", period: "1995-1999", department: "ECE" },
  { id: 20, name: "Mr.Pradeep A", position: "MD", company: "Sekaran Foundations", period: "2012-2016", department: "CVE" },
  { id: 21, name: "Mr.Moorthy Prakash", position: "Founder", company: "Shree Narayana Environ", period: "1991-1995", department: "ECE" },
  { id: 22, name: "Mr.Satish Vijayan", position: "Founder", company: "Nexdha Fintech", period: "1988-1992", department: "ECE" },
  { id: 23, name: "Mr.A.S.Praveen Raj", position: "MD", company: "Blend Interiors", period: "2014-2018", department: "CVE" },
  { id: 24, name: "Mr.Vineeth Vijayaraghavan", position: "Director", company: "Solarillion Foundation", period: "1994-1998", department: "ECE" },
  { id: 25, name: "Ms.Manasa Pillai", position: "Director", company: "Shrine Velankanni School", period: "1992-1996", department: "ECE" },
  { id: 26, name: "Ms.Pavithra Srinivasan", position: "Co-founder", company: "Galvenize test prep", period: "1996-2000", department: "ECE" },
  { id: 27, name: "Mr.Siddharta Govindaraj", position: "Founder", company: "Silver Stripe Software", period: "1997-2001", department: "ECE" },
  { id: 28, name: "Ms.Asha Yoganandan", position: "Founder", company: "Asha Ink", period: "1997-2001", department: "ECE" },
  { id: 29, name: "Mr.Sriharsha C", position: "MD", company: "Sree Constructions", period: "2012-2016", department: "CVE" },
  { id: 30, name: "Mr.Ratan Vishwanath Subramaniyan", position: "Manager", company: "Fibertek Commn Ltd", period: "2009-2013", department: "ECE" },
  { id: 31, name: "Mr.Kishore I", position: "Proprietor", company: "IK Infratech Solutions", period: "2011-2015", department: "CVE" },
  { id: 32, name: "Mr.B Sudharsan", position: "Head - Business", company: "ABS Consults", period: "2015-2019", department: "CVE" },
  { id: 33, name: "Mr. Rajkumar. D", position: "MD", company: "Solo Paints Pvt Ltd", period: "2010-2014", department: "CHE" },
  { id: 34, name: "Mr.Vasanth Immanuel", position: "CEO", company: "FR8", period: "1999-2003", department: "CHE" },
  { id: 35, name: "Mr. Himakiran Anugula", position: "Director", company: "NFNV Pvt.Ltd", period: "1995-1999", department: "CHE" },
  { id: 36, name: "Mr.Varadharajan Pandian", position: "CEO", company: "Acelabs Pvt. Ltd", period: "1994-1999", department: "CHE" },
  { id: 37, name: "Mr. Thandava Moorthy S", position: "Founder", company: "United Techno Solutions", period: "1995-1999", department: "CHE" },
  { id: 38, name: "Mr. Mohamed Hussain K", position: "Co- Founder", company: "THE ALIEN", period: "2013-2017", department: "CHE" },
  { id: 39, name: "Mr.Kavin K", position: "Co- Founder", company: "THE ALIEN", period: "2013-2017", department: "CHE" },
  { id: 40, name: "Mr. Vignesh Ganesan", position: "Co-founder", company: "Press 9 Solutions", period: "1998-2002", department: "IT" },
  { id: 41, name: "Ms Pallavi Aravind Narasimhan", position: "Co-Founder & CEO", company: "IMPRZD", period: "1996-2000", department: "IT" },
  { id: 42, name: "Mr. Venu madhav Chennupati", position: "Founder", company: "Pegase Health Systems", period: "1996-2000", department: "IT" },
  { id: 43, name: "Mr. Praveen J", position: "Director", company: "Propeltree", period: "2004-2008", department: "IT" },
  { id: 44, name: "Ms. Malini S", position: "VP", company: "Tyche payment Solutions", period: "2008-2012", department: "IT" },
  { id: 45, name: "Mr. Saravanan Ramakrishnan", position: "Managing Director", company: "Kellywille Business Solutions Pvt Ltd", period: "2007-11", department: "IT" },
  { id: 46, name: "Dr.Ramya S Moorthy", position: "Founder & Director", company: "Nimaya Robotics", period: "2007-2011", department: "EEE" },
  { id: 47, name: "Akash Jain", position: "Founder & Chief Executive Office", company: "MuPhile Labs", period: "2014-2018", department: "EEE" },
  { id: 48, name: "Balaji Kulothungan", position: "Co-Founder & CEO", company: "Galore Networks Private Limited", period: "1994-1998", department: "EEE" },
  { id: 49, name: "Mr.ARAVINDANKARUPPIAH K", position: "Managing Director", company: "M. Karuppiah Sons", period: "2017-2021", department: "CVE" },
  { id: 50, name: "Mr.HARITH BHARADWAAJ G", position: "Managing Partner", company: "Sri Chakra Builders & Consultants", period: "2017-2021", department: "CVE" },
  { id: 51, name: "Mr.SHARAFATH ALI J", position: "Proprietor", company: "J S Construction Pvt. Ltd", period: "2016-2020", department: "CVE" },
  { id: 52, name: "Ms.HARIPRIYAA A", position: "Managing Director", company: "Kans Builders Private Limited", period: "2015-2019", department: "CVE" },
  { id: 53, name: "Mr.SRIKRISHNA L", position: "Partner", company: "P S Constructions", period: "2015-2019", department: "CVE" },
  { id: 54, name: "Mr.CHETHANNARAYANAN S", position: "CEO", company: "SRS Design & Construction", period: "2015-2019", department: "CVE" },
  { id: 55, name: "Mr.SANTHOSH G", position: "Proprietor", company: "Santhosh Construction", period: "2015-2019", department: "CVE" },
  { id: 56, name: "Mr.Aadhithya Rajan S", position: "Founder", company: "The Colour Space", period: "2012-2016", department: "CVE" },
  { id: 57, name: "Mr.Karthick Pandiyan S", position: "MD", company: "Karthick Housing Pvt. Ltd", period: "2014-2018", department: "CVE" },
  { id: 58, name: "Mr.JAYAHARISHKUMAR S", position: "Proprietor", company: "JHK Builders", period: "2013-2017", department: "CVE" },
  { id: 59, name: "Mr.Varun Kumar S", position: "MD", company: "Eee Vee Homes", period: "2013-2017", department: "CVE" },
  { id: 60, name: "Mrs S.Vasuki Vinothini", position: "Chairman & Managing Director", company: "Kurukshetra IAS Academy", period: "2008-2012", department: "INT" },
  { id: 61, name: "MR.ANANTH NARAYANAN", position: "CO-FOUNDER & CEO", company: "MEDLIFE", period: "1991-1995", department: "MECH", companyStarted: "2014 (Acquired by PharmEasy in 2021)", employees: "~5,000 (pre-acquisition)", turnover: "₹363.4 crore (FY 2019)", companyBrief: "Medlife was a pioneering digital healthcare platform and online pharmacy in India, offering online medicine delivery, health check-ups, and tele-consultations before merging with PharmEasy in 2021." },
  { id: 62, name: "MR.ISRAEL JEBSINGH IAS", position: "DIRECTOR", company: "OFFICIERS IAS ACADEMY", period: "1992-1996", department: "MECH", companyStarted: "2013", employees: "~50–150", turnover: "₹15–50 crore (estimated)", companyBrief: "Officers IAS Academy is a Chennai-based civil services coaching institute run by former IAS officers, providing training and mentorship for UPSC aspirants." },
  { id: 63, name: "MR.SANJEEV S VAKIL", position: "CEO", company: "Hindustan Institute of Maritime Training (HIMT)", period: "1985-1990", department: "MECH", companyStarted: "1998", employees: "~100–250", turnover: "₹30–75 crore (estimated)", companyBrief: "HIMT is a leading maritime education and training institution in India, offering approved courses for aspiring and serving seafarers for merchant navy careers." },
  { id: 64, name: "MR.VINAYAK R ESHWAR", position: "DIRECTOR", company: "ORIENT IMPEX", period: "2008-2012", department: "MECH", companyStarted: "1978", employees: "11–25", turnover: "₹5–25 crore", companyBrief: "Orient Impex is a specialized supplier and processor of high-performance steel plates, including high-strength and abrasion-resistant grades for heavy industries." },
  { id: 65, name: "MR.PALANIAPPAN THIYAGARAJAN", position: "DIRECTOR", company: "IYAPPAN ENGINEERING INDUSTRIES PVT LTD", period: "1995-1999", department: "MECH", companyStarted: "1991", employees: "~50–200", turnover: "₹10–40 crore (estimated)", companyBrief: "Iyappan Engineering Industries Pvt Ltd is a Chennai-based manufacturer producing machinery and equipment for diverse industrial applications." },
  { id: 66, name: "Ambareesh Ramakrishnan", position: "Founder & CEO", company: "ANTPOD", period: "2020-2023", department: "Automobile" },
  { id: 67, name: "Shameem Javed A", position: "Proprietor", company: "Alternative Soils", period: "2017-Present", department: "Biotechnology" },
  { id: 68, name: "Harshita Gupta", position: "CEO & Director", company: "Morulaa HealthTech Pvt Ltd", period: "2012-Present", department: "Biotechnology" },
  { id: 69, name: "Saranya Mohan", position: "Proprietor", company: "Innovative health care Pvt Ltd", period: "", department: "" },
  { id: 70, name: "Balaji E", position: "Founder & Director", company: "Seagrass Tech Private Limited", period: "2016-present", department: "Biotechnology" },
  { id: 71, name: "Vyas Dhamodaran", position: "CEO", company: "SYNORBS Biosolutions Pvt Ltd", period: "2016-2019", department: "Biotechnology" },
  { id: 72, name: "Kabilan K M", position: "Director", company: "ZOVI Food Industries Pvt Ltd", period: "2020", department: "" },
]

// Explicit image overrides for known filenames in public/alumni-profile
const imageOverrides: Record<string, string> = {
  "B Alagu Selvan": "/alumni-profile/ALAGU-SELVAN.webp",
  "T. V. Sivakumar": "/alumni-profile/sivakumar-entrepreneur.webp",
  "Dr. Mallik Mahalingam": "/alumni-profile/MALIK-MAHALINGAM-ENTRPRE.webp",
  "Mr. Jigar Doshi": "/alumni-profile/JIGAR-JOSHI-ENTREPR.webp",
  "S. Prashanth": "/alumni-profile/Prashanth S-ENTREPRE.webp",
  "Mr. Jonathan Siddharth": "/alumni-profile/jonathan-entrepr.webp",
  "G. Srikrishnan": "/alumni-profile/Srikrishnan G-entrepre.webp",
  "T. Srinivasan": "/alumni-profile/t-srinivasan-entrpre.webp",
  "Dr. Doreen Hephzibah Miriam": "/alumni-profile/doreen-entrepre.webp",
  "Mr. Gautham Shankar": "/alumni-profile/Gautham Shankar-entrepre.webp",
  "Mr. Praveen Sekar": "/alumni-profile/Praveen Sekar-entrepre.webp",
  "Ms. Shwetha Lakshmanan": "/alumni-profile/swetha-laks-entrep.webp",
  "Mr.Arun Bhikshesvaran": "/alumni-profile/Arun Bhikshesvaran.webp",
  "Mr.Karunakaran": "/alumni-profile/Karunakaran.webp",
  "Mr.Pravin Shekar": "/alumni-profile/Pravin Shekar.webp",
  "Mr.Udeep.B": "/alumni-profile/Udeep.B (1).webp",
  "Mr.Ramanathan Srinivasan": "/alumni-profile/Ramanathan Srinivasan.webp",
  "Ms.Sowmya Mahadevan": "/alumni-profile/Sowmya Mahadevan 1.webp",
  "Mr.Pradeep A": "/alumni-profile/pradeep-cve-1.webp",
  "Mr. Premdas VGP": "/alumni-profile/PREMDAS-PROMINENT-EEE.webp",
  "Mr.Moorthy Prakash": "/alumni-profile/Moorthy Prakash.webp",
  "Mr.Satish Vijayan": "/alumni-profile/Satish Vijayan.webp",
  "Mr.A.S.Praveen Raj": "/alumni-profile/Praveen raj.webp",
  "Mr.Vineeth Vijayaraghavan": "/alumni-profile/Vineeth Vijayaraghavan.webp",
  "Ms.Manasa Pillai": "/alumni-profile/Manasa Pillai.webp",
  "Ms.Pavithra Srinivasan": "/alumni-profile/Pavithra Srinivasan.webp",
  "Mr.Siddharta Govindaraj": "/alumni-profile/Siddharta Govindaraj.webp",
  "Ms.Asha Yoganandan": "/alumni-profile/Asha.webp",
  "Mr.Sriharsha C": "/alumni-profile/Sriharsha.webp",
  "Mr.Ratan Vishwanath Subramaniyan": "/alumni-profile/Ratan Vishwanath Subramaniyan.webp",
  "Mr.Kishore I": "/alumni-profile/Kishore.webp",
  "Mr.B Sudharsan": "/alumni-profile/sudharsan.webp",
  "Mr. Rajkumar. D": "/alumni-profile/RAJKUMAR-CHE.webp",
  "Mr.Vasanth Immanuel": "/alumni-profile/VASANTH -CHE.webp",
  "Mr. Himakiran Anugula": "/alumni-profile/HIMAKIRAN-CHE 1.webp",
  "Mr.Varadharajan Pandian": "/alumni-profile/VARADHARAJAN-CHE.webp",
  "Mr. Thandava Moorthy S": "/alumni-profile/THANDVA MOORTHY -CHE.webp",
  "Mr. Mohamed Hussain K": "/alumni-profile/MOHAMED HOSSAIN-CHE.webp",
  "Mr.Kavin K": "/alumni-profile/KAVIN-CHE.webp",
  "Mr. Vignesh Ganesan": "/alumni-profile/vignesh1.webp",
  "Ms Pallavi Aravind Narasimhan": "/alumni-profile/pallavi.webp",
  "Mr. Venu madhav Chennupati": "/alumni-profile/venu.webp",
  "Mr. Praveen J": "/alumni-profile/Praveen Sekar-entrepre.webp",
  "Ms. Malini S": "/alumni-profile/malini.webp",
  "Dr.Ramya S Moorthy": "/alumni-profile/Ramya-s-moorthy_11zon.webp",
  "Mr. Saravanan Ramakrishnan": "/alumni-profile/saravanan.webp",
  "Akash Jain": "/alumni-profile/akash jain.webp",
  "Balaji Kulothungan": "/alumni-profile/Balajikolochungan.webp",
  "Balaji E": "/alumni-profile/Balaji.webp",
  "Ambareesh Ramakrishnan": "/alumni-profile/Ambareesh Ramakrishnan 2012-2016 batch.webp",
  "Harshita Gupta": "/alumni-profile/Harshitha.webp",
  "Shameem Javed A": "/alumni-profile/shameem.webp",
  "Kabilan K M": "/alumni-profile/kabi.webp",
  "Vyas Dhamodaran": "/alumni-profile/Vyas.webp",
  "MR.ANANTH NARAYANAN": "/alumni-profile/ANAND NARAYANAN.webp",
  "MR.ISRAEL JEBSINGH IAS": "/alumni-profile/Aron Israsel Jebasingh.webp",
  "MR.SANJEEV S VAKIL": "/alumni-profile/SANJIV VAKIL.webp",
  "MR.VINAYAK R ESHWAR": "/alumni-profile/Vinayak Easwar.webp",
  "Mrs S.Vasuki Vinothini": "/alumni-profile/Mrs. S. Vasuki Vinothini.webp",
  "MR.PALANIAPPAN THIYAGARAJAN": "/alumni-profile/PANALIAPPAN.webp",
  "Mr.SRIKRISHNA L": "/alumni-profile/CVE_SRIKRISHNA L 15-19.webp",
  "Mr.ARAVINDANKARUPPIAH K": "/alumni-profile/Aravidhan Karu 17-21.webp",
  "Mr.HARITH BHARADWAAJ G": "/alumni-profile/CVE_HARITH BHARADWAAJ G 17-21.webp",
  "Mr.SHARAFATH ALI J": "/alumni-profile/CVE_Sharafath Ali 16-20.webp",
  "Ms.HARIPRIYAA A": "/alumni-profile/CVE_Haripriya A 15-19.webp",
  "Mr.CHETHANNARAYANAN S": "/alumni-profile/CVE_CHETHANNARAYANAN  S 15-19.webp",
  "Mr.SANTHOSH G": "/alumni-profile/CVE_Santhosh G 15-19 1.webp",
  "Mr.Aadhithya Rajan S": "/alumni-profile/CVE_Aadhithya Rajan 12-16.webp",
  "Mr.Karthick Pandiyan S": "/alumni-profile/CVE_Karthick Pandiyan S 14-18.webp",
  "Mr.JAYAHARISHKUMAR S": "/alumni-profile/CVE_JAYAHARISHKUMAR S 13-17.webp",
  "Mr.Varun Kumar S": "/alumni-profile/CVE_Varun Kumar S 13-17.webp",
  "Saranya Mohan": "/alumni-profile/pras.webp",
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
}

function removeTitles(input: string): string {
  return input.replace(/^(mr\.|mrs\.|ms\.|dr\.|prof\.)\s+/i, "").trim()
}

function normalizeNameForOverride(input: string): string {
  return removeTitles(input)
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
}

const normalizedOverrideMap: Record<string, string> = Object.fromEntries(
  Object.entries(imageOverrides).map(([key, value]) => [
    normalizeNameForOverride(key),
    value,
  ])
)

function AlumniCard({
  data,
  index,
}: {
  data: Alumni
  index: number
}) {
  const baseName = data.name
  const noTitle = removeTitles(baseName)
  const tokens = noTitle.split(/\s+/).filter(Boolean)
  const first = tokens[0] || ""
  const last = tokens[tokens.length - 1] || ""
  const firstLast = [first, last].filter(Boolean).join(" ")
  const initials = tokens
    .map((token) => token[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  const folders = ["alumni-profile"]
  const names = [
    baseName,
    noTitle,
    firstLast,
    first,
    last,
    initials,
    slugify(baseName),
    slugify(noTitle),
    slugify(firstLast),
    baseName.replace(/\./g, ""),
    noTitle.replace(/\./g, ""),
  ]

  const extensions = ["webp", "jpg", "jpeg", "png"]
  const sources: string[] = []

  const overrideSrc =
    normalizedOverrideMap[normalizeNameForOverride(baseName)] || data.image

  if (overrideSrc) {
    sources.push(overrideSrc)
  }

  for (const folder of folders) {
    const encodedFolder = encodeURIComponent(folder)

    for (const name of names) {
      for (const extension of extensions) {
        sources.push(`/${encodedFolder}/${name}.${extension}`)
      }
    }
  }

  sources.push("/ALumini%20profile/noprofile.webp")

  const [idx, setIdx] = useState(0)
  const src = sources[idx]

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.5,
        delay: (index % 4) * 0.055,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:border-[var(--color-orange)]/50 hover:shadow-xl"
    >
      {/* Card accent */}
      <div className="absolute left-0 top-0 h-1 w-0 bg-[var(--color-orange)] transition-all duration-500 group-hover:w-full" />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Portrait */}
        <div className="relative mx-auto mb-5 h-28 w-28 overflow-hidden rounded-full border border-border bg-muted shadow-sm transition-all duration-500 group-hover:border-[var(--color-orange)]/60 sm:h-32 sm:w-32">
          <div className="absolute inset-0 flex items-center justify-center bg-[var(--color-orange)]/10">
            {idx < sources.length ? (
              <Image
                src={src}
                alt={data.name}
                width={128}
                height={128}
                className="relative z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={() => setIdx((current) => current + 1)}
                priority={false}
              />
            ) : (
              <span className="text-3xl font-bold tracking-tight text-[var(--color-orange)]">
                {initials}
              </span>
            )}
          </div>
        </div>

        {/* Identity */}
        <div className="flex flex-1 flex-col text-center">
          <h3 className="text-lg font-bold leading-snug tracking-tight text-card-foreground transition-colors duration-300 group-hover:text-[var(--color-orange)] sm:text-xl">
            {data.name}
          </h3>

          <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.19em] text-[var(--color-orange)]">
            {data.position}
          </p>

          {data.company && (
            <p className="mt-2 text-sm font-medium leading-relaxed text-muted-foreground">
              {data.company}
            </p>
          )}

          {/* Company information */}
          {(data.companyStarted || data.employees || data.turnover) && (
            <div className="mt-5 space-y-2 rounded-xl border border-border bg-muted/50 p-3 text-left">
              {data.companyStarted && (
                <div className="flex items-start justify-between gap-3 text-xs">
                  <span className="shrink-0 font-semibold text-card-foreground">
                    Founded
                  </span>
                  <span className="text-right text-muted-foreground">
                    {data.companyStarted}
                  </span>
                </div>
              )}

              {data.employees && (
                <div className="flex items-start justify-between gap-3 text-xs">
                  <span className="shrink-0 font-semibold text-card-foreground">
                    Team
                  </span>
                  <span className="text-right text-muted-foreground">
                    {data.employees}
                  </span>
                </div>
              )}

              {data.turnover && (
                <div className="flex items-start justify-between gap-3 text-xs">
                  <span className="shrink-0 font-semibold text-card-foreground">
                    Turnover
                  </span>
                  <span className="text-right text-muted-foreground">
                    {data.turnover}
                  </span>
                </div>
              )}
            </div>
          )}

          {data.companyBrief && (
            <p className="mt-4 text-left text-xs leading-relaxed text-muted-foreground">
              {data.companyBrief}
            </p>
          )}
        </div>
      </div>

      {/* Batch and department */}
      {(data.period || data.department) && (
        <div className="border-t border-border px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[10px] font-bold uppercase tracking-[0.13em] text-muted-foreground">
            {data.period && <span>{data.period}</span>}
            {data.period && data.department && (
              <span className="text-[var(--color-orange)]">/</span>
            )}
            {data.department && (
              <span className="text-[var(--color-orange)]">
                {data.department}
              </span>
            )}
          </div>
        </div>
      )}
    </motion.article>
  )
}

function SectionEyebrow({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--color-orange)]">
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-orange)]" />
      {children}
    </div>
  )
}

export default function AlumniPage() {
  const groupedAlumni = useMemo(() => {
    const groups: Record<string, Alumni[]> = {}

    alumni.forEach((alumnus) => {
      const department = alumnus.department?.trim() || "Other"

      if (!groups[department]) {
        groups[department] = []
      }

      groups[department].push(alumnus)
    })

    const sortedGroups = Object.keys(groups).sort()
    const result: Record<string, Alumni[]> = {}

    sortedGroups.forEach((department) => {
      result[department] = groups[department]
    })

    return result
  }, [])

  const totalDepartments = Object.keys(groupedAlumni).length

  return (
    <main className="page-container relative min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden border-b border-border px-6 pb-20 pt-36 sm:px-10 md:min-h-[700px] md:px-16 md:pt-40">
        {/* Background */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grid opacity-50"
        />

        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 top-10 h-[480px] w-[480px] rounded-full bg-[var(--color-orange)]/10 blur-[130px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl"
          >
            <SectionEyebrow>
              E-CELL SVCE / ALUMNI NETWORK
            </SectionEyebrow>

            <h1 className="display-heading max-w-5xl text-[clamp(3.5rem,10vw,8.5rem)] font-black leading-[0.88] tracking-[-0.075em] text-foreground">
              BUILT
              <br />
              TO <span className="text-[var(--color-orange)]">LEAD.</span>
            </h1>

            <div className="mt-9 grid gap-8 md:grid-cols-12 md:items-end">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="body-lg max-w-2xl text-muted-foreground md:col-span-7"
              >
                Meet the entrepreneurs, founders, and industry leaders who
                began their journeys at SVCE and continue to shape businesses,
                industries, and communities.
              </motion.p>

              <div className="flex flex-wrap items-center gap-3 md:col-span-5 md:justify-end">
                <a
                  href="#alumni-directory"
                  className="inline-flex items-center gap-3 rounded-full bg-[var(--color-orange)] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.13em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[var(--color-orange)]/20"
                >
                  Explore Alumni
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href="mailto:ecell@svce.ac.in"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-xs font-bold uppercase tracking-[0.13em] text-foreground transition-colors hover:border-[var(--color-orange)] hover:text-[var(--color-orange)]"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </motion.div>

          {/* Hero bottom stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-20 grid grid-cols-2 border-y border-border sm:grid-cols-3"
          >
            <div className="border-r border-border py-6 pr-4 sm:py-8">
              <p className="text-4xl font-black tracking-tight text-foreground sm:text-5xl">
                {alumni.length}
                <span className="text-[var(--color-orange)]">+</span>
              </p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Alumni profiles
              </p>
            </div>

            <div className="border-border py-6 pl-5 sm:border-r sm:px-8 sm:py-8">
              <p className="text-4xl font-black tracking-tight text-foreground sm:text-5xl">
                {totalDepartments}
                <span className="text-[var(--color-orange)]">+</span>
              </p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Departments
              </p>
            </div>

            <div className="col-span-2 border-t border-border py-6 sm:col-span-1 sm:border-0 sm:py-8 sm:pl-8">
              <p className="text-4xl font-black tracking-tight text-foreground sm:text-5xl">
                30<span className="text-[var(--color-orange)]">+</span>
              </p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                Years of legacy
              </p>
            </div>
          </motion.div>
        </div>

        <div className="pointer-events-none absolute bottom-8 right-8 hidden select-none text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground/50 md:block">
          SVCE / ENTREPRENEURSHIP / 01
        </div>
      </section>

      {/* =========================================================
          NETWORK STATEMENT
      ========================================================= */}
      <section className="relative overflow-hidden border-b border-border px-6 py-24 sm:px-10 md:px-16 md:py-32">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-[var(--color-orange)]/[0.06] blur-[110px]"
        />

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <SectionEyebrow>
              01 / A CONTINUING LEGACY
            </SectionEyebrow>

            <h2 className="heading-xl max-w-2xl font-black leading-[1.05] tracking-tight text-foreground">
              From campus beginnings to
              <span className="text-[var(--color-orange)]">
                {" "}industry impact.
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-5 lg:col-start-8"
          >
            <p className="body-lg leading-relaxed text-muted-foreground">
              From early computing pioneers to healthcare founders, digital
              transformation leaders, and industrial innovators, SVCE alumni
              have carried their ideas into diverse sectors.
            </p>

            <p className="mt-5 body-copy leading-relaxed text-muted-foreground">
              Their journeys represent the ambition, initiative, and
              entrepreneurial spirit that continue to inspire the next
              generation of student builders.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          DIRECTORY
      ========================================================= */}
      <section
        id="alumni-directory"
        className="scroll-mt-24 px-6 py-24 sm:px-10 md:px-16 md:py-32"
      >
        <div className="mx-auto max-w-7xl">
          {/* Directory heading */}
          <div className="mb-16 flex flex-col gap-6 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionEyebrow>
                02 / THE PEOPLE BEHIND THE JOURNEY
              </SectionEyebrow>

              <h2 className="heading-xl max-w-3xl font-black leading-tight tracking-tight text-foreground">
                The alumni
                <br />
                <span className="text-[var(--color-orange)]">
                  directory.
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
              <Users className="h-4 w-4 text-[var(--color-orange)]" />
              {alumni.length} Profiles
            </div>
          </div>

          {/* Department groups */}
          <div className="space-y-24">
            {Object.entries(groupedAlumni).map(
              ([department, departmentAlumni], deptIndex) => (
                <section key={department}>
                  {/* Department heading */}
                  <div className="mb-8 flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-orange)]/10 text-[var(--color-orange)]">
                      <GraduationCap className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                        Department
                      </p>
                      <h3 className="mt-1 text-xl font-black uppercase tracking-tight text-foreground sm:text-2xl">
                        {department}
                      </h3>
                    </div>

                    <div className="h-px flex-1 bg-border" />

                    <span className="shrink-0 text-xs font-semibold tabular-nums text-muted-foreground">
                      {String(departmentAlumni.length).padStart(2, "0")}{" "}
                      <span className="hidden sm:inline">ALUMNI</span>
                    </span>
                  </div>

                  {/* Alumni cards */}
                  <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {departmentAlumni.map((alumnus, index) => (
                      <AlumniCard
                        key={alumnus.id}
                        data={{
                          ...alumnus,
                          image:
                            imageOverrides[alumnus.name] || alumnus.image,
                        }}
                        index={deptIndex * 100 + index}
                      />
                    ))}
                  </div>
                </section>
              )
            )}
          </div>
        </div>
      </section>

      {/* =========================================================
          CLOSING CTA
      ========================================================= */}
      <section className="px-6 pb-24 sm:px-10 md:px-16 md:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#171717] px-7 py-16 text-white sm:px-12 md:px-20 md:py-24"
        >
          {/* CTA background details */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full border border-white/10"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-8 -top-16 h-[280px] w-[280px] rounded-full border border-white/10"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[var(--color-orange)]/20 blur-[100px]"
          />

          <div className="relative z-10 max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-orange)]" />
              E-CELL SVCE / ALUMNI
            </div>

            <h2 className="text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl md:text-7xl">
              YOUR JOURNEY
              <br />
              CAN INSPIRE
              <br />
              <span className="text-[var(--color-orange)]">
                THE NEXT.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              Are you an SVCE alumnus building something meaningful? Connect
              with E-Cell SVCE to mentor student builders, share your venture
              story, and contribute to the next generation of entrepreneurs.
            </p>

            <a
              href="mailto:ecell@svce.ac.in"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[var(--color-orange)] px-7 py-4 text-xs font-bold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#ff7b49] hover:shadow-xl hover:shadow-[var(--color-orange)]/20"
            >
              <Mail className="h-4 w-4" />
              Connect with E-Cell
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="relative z-10 mt-16 flex items-center justify-between border-t border-white/15 pt-6 text-[9px] font-bold uppercase tracking-[0.2em] text-white/40 sm:text-[10px]">
            <span>SVCE ENTREPRENEURSHIP CELL</span>
            <span>IDEAS INTO IMPACT.</span>
          </div>
        </motion.div>
      </section>
    </main>
  )
}