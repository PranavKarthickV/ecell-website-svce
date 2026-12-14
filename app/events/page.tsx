
"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Users,
  Sparkles,
  Archive,
  ChevronDown,
} from "lucide-react";

type Participant = {
  id: number;
  name: string;
  studentClass: string;
  idea?: string;
  description?: string;
};

type Event = {
  id: number;
  title: string;
  category: string;
  description: string;
  date: string;
  location: string;
  participantsInfo: string;
  image: string;
  color: "primary" | "secondary" | "accent";
  participants?: Participant[];
  time?: string;
  featured?: boolean;
};

const events: Event[] = [
  {
    id: 26,
    title: "E-Cell Inauguration Ceremony 2024-2025",
    category: "Inauguration",
    description:
      "Official inauguration of SVCE E-Cell for AY 2024-2025 featuring keynote address by Mr. T. Vignesh (Associate Business Facilitating Officer, Bureau for facilitating MSME) and Guest of Honour Dr. T.J. Jeyaprabha. The event marked the beginning of a new chapter in fostering innovation and entrepreneurship at SVCE.",
    date: "October 29, 2024",
    location: "Function Hall, SVCE",
    participantsInfo: "E-Cell Members & Faculty",
    image: "/events/inguarartion.jpg",
    color: "primary",
  },
  {
    id: 25,
    title: "IITM Research Park Hack Day - Hardware Meetup",
    category: "Meetup",
    description:
      "Exclusive hardware enthusiasts meetup featuring speaker sessions, ideathon, and open discussions on hardware innovation. E-Cell members Subash Chandra Bose, Madhad Krishna, and Bala Pranav represented SVCE, gaining invaluable insights from startup founders and industry experts.",
    date: "October 2024",
    location: "IITM Research Park",
    participantsInfo: "SVCE E-Cell Representatives",
    image: "/events/researchpark.jpg",
    color: "accent",
  },
  {
    id: 24,
    title: "Calibrations 2024 - Pitch Wars",
    category: "Competition",
    description:
      "High-energy pitching competition where teams were assigned the same product but developed distinct marketing and business strategies. Teams presented their approaches persuasively, showcasing understanding of business models, target markets, and brand positioning with audience voting.",
    date: "September 2024",
    location: "SVCE",
    participantsInfo: "Multiple Teams",
    image: "/events/pitchwars.jpg",
    color: "secondary",
  },
  {
    id: 23,
    title: "Calibrations 2024 - Decode X",
    category: "Competition",
    description:
      "Multi-round competition testing creativity, pattern recognition, and quick decision-making skills through engaging puzzles, visual challenges, and logic-based tasks requiring adaptability and strategic thinking.",
    date: "September 2024",
    location: "SVCE",
    participantsInfo: "Multiple Participants",
    image: "/events/decodex.jpg",
    color: "accent",
  },
  {
    id: 22,
    title: "Women's Day Stalls/Bazaars",
    category: "Marketplace",
    description:
      "Exclusive marketplace supporting Women Empowerment Cell where young women entrepreneurs showcased and sold products including food, accessories, clothing, handmade crafts, Mehendi services, and interactive games, fostering female entrepreneurship.",
    date: "March 8, 2024",
    location: "SVCE Campus",
    participantsInfo: "Women Entrepreneurs",
    image: "/events/womenbazzar.jpg",
    color: "primary",
  },
  {
    id: 21,
    title: "Community Meetups",
    category: "Meetup",
    description:
      "Community Meetups created a recurring space for students to discuss ideas, explore entrepreneurship, receive mentorship, and connect with peers. Sessions covered idea generation, business models, funding, and marketing.",
    date: "Ongoing (Every Thursday)",
    location: "SVCE Campus",
    participantsInfo: "Open to all students",
    image: "/events/communitymeetup.jpg",
    color: "primary",
  },
  {
    id: 20,
    title: "IIT Madras E-Summit 2025 & E-Auction",
    category: "Summit",
    description:
      "SVCE E-Cell members participated in the E-Auction, simulating real-world investment and startup valuation scenarios, testing financial decision-making, negotiation, and strategic thinking.",
    date: "March 1, 2025",
    location: "IIT Madras",
    participantsInfo: "SVCE E-Cell Team",
    image: "/events/iit_2025.jpg",
    color: "primary",
  },
  {
    id: 19,
    title: "MSME Idea Hackathon 4.0",
    category: "Hackathon",
    description:
      "A high-energy hackathon where students pitched innovative solutions to real-world challenges. 18 proposals from SVCE were forwarded for incubation.",
    date: "October 29, 2024",
    location: "Library Conference Hall, SVCE",
    participantsInfo: "18 Proposals Selected",
    image: "/events/msme.JPG",
    color: "secondary",
  },
  {
    id: 18,
    title: "MoU with E-Cell MANIT Bhopal",
    category: "Collaboration",
    description:
      "A collaboration to promote joint events and mutual support. SVCE E-Cell was named the official outreach partner for MANIT Bhopal's E-Summit 2025.",
    date: "October 14, 2024",
    location: "SVCE & MANIT Bhopal",
    participantsInfo: "Official Partnership",
    image: "/events/bhopal.jpg",
    color: "accent",
  },
  {
    id: 17,
    title: "IIT Madras EDD Cohort – Growth Track",
    category: "Program",
    description:
      "A collaborative entrepreneurship program with IIT Madras, offering mentorship, startup ideation, market validation, and exposure to funding mechanisms.",
    date: "April 1, 2024",
    location: "IIT Madras & SVCE",
    participantsInfo: "2024-2025 Cohort",
    image: "/events/iitmadras.jpg",
    color: "primary",
  },
  {
    id: 16,
    title: "Entrepreneurship Pitching League (EPL)",
    category: "Competition",
    description:
      "A pitching competition where students created innovative products by blending multiple fields such as education, automobiles, waste management, and electronics.",
    date: "March 18, 2024",
    location: "SVCE (Highways 2024)",
    participantsInfo: "Winners Announced",
    image: "/events/epl.jpg",
    color: "secondary",
    participants: [
      { id: 1, name: "Johin Gill & Kavi Raj E", studentClass: "AE, 2nd Year" },
      { id: 2, name: "N. Jegatheesh & Giridharan S N", studentClass: "ECE A, 1st Year" },
    ],
  },
  {
    id: 15,
    title: "Meme Marketing Competition",
    category: "Competition",
    description:
      "A creative challenge where students designed witty and impactful marketing memes blending humor with branding.",
    date: "March 17, 2024",
    location: "SVCE (Highways 2024)",
    participantsInfo: "Winners Announced",
    image: "/events/mememarketing.jpg",
    color: "accent",
    participants: [
      { id: 1, name: "Infant Rohith A", studentClass: "IT A, 1st Year" },
      { id: 2, name: "Nihil Rayen P", studentClass: "AIDS, 1st Year" },
    ],
  },
  {
    id: 14,
    title: "Pitch Palooza – Women's Day Competition",
    category: "Competition",
    description:
      "A business pitch competition for women entrepreneurs to showcase innovative ideas and receive mentorship from judges.",
    date: "March 11, 2024",
    location: "Library Seminar Hall, SVCE",
    participantsInfo: "Multiple Teams",
    image: "/events/pitch paloza.jpg",
    color: "primary",
  },
  {
    id: 13,
    title: "Pitch Perfect Workshop",
    category: "Workshop",
    description:
      "An interactive workshop on effective pitching, persuasive communication, and storytelling, led by Gurunathraj E (Founder of Metal Protection in EPIC).",
    date: "February 29, 2024",
    location: "Online (E-Lobby Webinar Series)",
    participantsInfo: "Open to all students",
    image: "/events/ptchperfect.jpg",
    color: "secondary",
  },
  {
    id: 12,
    title: "From Rookie to All Star - LinkedIn Profile Building",
    category: "Webinar",
    description:
      "The 1st E-Lobby Webinar Series session focused on LinkedIn Profile Building, led by Subash (E-Cell Executive Member). Participants learned professional networking, personal branding, profile optimization, and strategies for career growth through LinkedIn.",
    date: "February 5, 2024",
    location: "Online (E-Lobby Webinar Series)",
    participantsInfo: "Open to all students",
    image:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop&crop=center",
    color: "accent",
  },
  {
    id: 1,
    title: "Entrepreneurship Workshop",
    category: "Workshop",
    description:
      "A comprehensive workshop on entrepreneurship basics, business model canvas, and pitching techniques for aspiring entrepreneurs.",
    date: "March 15, 2023",
    location: "Main Auditorium, SVCE",
    participantsInfo: "120 Participants",
    image: "/events/enterpenurworkshop.jpg",
    color: "primary",
  },
  {
    id: 2,
    title: "Startup Pitch Competition",
    category: "Competition",
    description:
      "Students presented their innovative startup ideas to a panel of judges from the industry. Cash prizes and mentorship opportunities were awarded.",
    date: "February 28, 2023",
    location: "Seminar Hall, SVCE",
    participantsInfo: "50 Teams",
    image: "/events/startup.jpg",
    color: "secondary",
  },
  {
    id: 3,
    title: "Industry Expert Talk Series",
    category: "Seminar",
    description:
      "A series of talks by industry experts sharing their entrepreneurial journey, challenges faced, and insights on building successful startups.",
    date: "January 10, 2023",
    location: "Virtual Event",
    participantsInfo: "200+ Attendees",
    image: "/events/industrytalk.jpg",
    color: "accent",
  },
  {
    id: 4,
    title: "Hackathon 2023",
    category: "Competition",
    description:
      "A 24-hour coding marathon where participants worked on innovative solutions to real-world problems. Prizes were awarded for the best solutions.",
    date: "December 5, 2022",
    location: "Computer Science Block, SVCE",
    participantsInfo: "30 Teams",
    image: "/events/hackathon 2023.jpg",
    color: "primary",
    participants: [
      {
        id: 1,
        name: "Team Innovate",
        studentClass: "CSE, 3rd Year",
        idea: "AI-Powered Waste Sorting",
        description: "A system to automate recycling processes.",
      },
      {
        id: 2,
        name: "Code Wizards",
        studentClass: "IT, 2nd Year",
        idea: "Health Monitoring Wearable",
        description: "A low-cost band for tracking vital signs.",
      },
      {
        id: 3,
        name: "Future Coders",
        studentClass: "ECE, 4th Year",
        idea: "Smart Traffic Management",
        description: "IoT solution to reduce city congestion.",
      },
      {
        id: 4,
        name: "Data Dynamos",
        studentClass: "CSE, 3rd Year",
        idea: "Personalized Learning Platform",
        description: "An adaptive platform for K-12 students.",
      },
    ],
  },
  {
    id: 5,
    title: "Business Plan Workshop",
    category: "Workshop",
    description:
      "An interactive workshop on creating effective business plans, financial projections, and market analysis for startups.",
    date: "November 20, 2022",
    location: "MBA Department, SVCE",
    participantsInfo: "80 Participants",
    image: "/events/businnessplan.jpg",
    color: "secondary",
  },
  {
    id: 6,
    title: "E-Summit 2022",
    category: "Conference",
    description:
      "Annual entrepreneurship summit featuring keynote speeches, panel discussions, workshops, and networking opportunities with industry leaders.",
    date: "October 15, 2022",
    location: "SVCE Campus",
    participantsInfo: "500+ Attendees",
    image: "/events/esummit.jpg",
    color: "accent",
  },
];

const recentEvents: Event[] = [
  {
    id: 1001,
    title: "Startup Surge'25",
    category: "Startup Pitching",
    description:
      "Startup Surge'25 brought students into a startup pitching environment where ideas were presented before industry judges. The event focused on pitching, mentorship, feedback, incubation opportunities, and pathways for scaling promising ideas.",
    date: "9 April 2025",
    time: "9:00 AM – 3:00 PM",
    location: "Function Hall",
    participantsInfo:
      "Arvind A R, Ashok Leyland · Yogeshwara Govindaraj, Zoho Commerce · Nithin Alexander, Entrepreneurs of Madras",
    image: "/events/startup-surge-25-event-collage.png",
    color: "primary",
    featured: true,
  },
  {
    id: 1002,
    title: "Highways 2025 · Roast Tank",
    category: "Entrepreneurship • Strategy • Competition",
    description:
      "A reverse Shark Tank-style challenge where participants explored absurd ideas, creative pitching, and unconventional business thinking.",
    date: "24 April 2025",
    time: "1:00 PM – 4:00 PM",
    location: "Video Hall",
    participantsInfo: "Highways 2025",
    image: "/events/highways-2025-collage.png",
    color: "secondary",
    featured: true,
  },
  {
    id: 1003,
    title: "Highways 2025 · Monopoly Madness",
    category: "Entrepreneurship • Strategy • Competition",
    description:
      "A strategy-driven challenge focused on negotiation, financial planning, and decision-making.",
    date: "25 April 2025",
    time: "1:00 PM – 4:00 PM",
    location: "EG Hall",
    participantsInfo: "Highways 2025",
    image: "/events/highways-2025-collage.png",
    color: "secondary",
  },
  {
    id: 1004,
    title: "Highways 2025 · EPL 2025",
    category: "Entrepreneurship • Strategy • Competition",
    description:
      "A three-round pitching challenge designed to test participants' ability to develop and communicate business ideas.",
    date: "26 April 2025",
    time: "9:30 AM – 12:30 PM",
    location: "Biotech Seminar Hall",
    participantsInfo: "Highways 2025",
    image: "/events/highways-2025-collage.png",
    color: "secondary",
  },
  {
    id: 1005,
    title: "Highways 2025 · Opinion Buzz",
    category: "Entrepreneurship • Strategy • Competition",
    description:
      "A campus engagement activity built around spontaneous questions, opinions, and quick thinking.",
    date: "",
    location: "SVCE Campus",
    participantsInfo: "Highways 2025",
    image: "/events/highways-2025-collage.png",
    color: "secondary",
  },
  {
    id: 1006,
    title: "MSME Idea Hackathon 5.0",
    category: "Hackathon • Innovation • Entrepreneurship",
    description:
      "MSME Idea Hackathon 5.0 encouraged students to develop innovative solutions around real-world challenges, connecting entrepreneurship with technology, sustainability, and national innovation priorities.",
    date: "18 August 2025",
    time: "9:30 AM – 3:30 PM",
    location: "Library Conference Hall & Seminar Hall",
    participantsInfo: "E-Cell SVCE + Ministry of MSME, Government of India",
    image: "/events/msme-idea-hackathon-5.png",
    color: "accent",
    featured: true,
  },
  {
    id: 1007,
    title: "Startify 3.0",
    category: "Startup Ecosystem • Entrepreneurship",
    description:
      "Startify 3.0 introduced students to the wider startup ecosystem through initiatives and opportunities connected with CED Anna University, including prototyping, pitching, entrepreneurship, and funding opportunities.",
    date: "Academic Year 2025–26",
    location: "Anna University",
    participantsInfo:
      "Startup Café Prototyping Hackathon · Pitch X · Startup Mughavari · Guru's Pitch · Scholar's Spin-Off",
    image: "/events/startify-3-poster-1.png",
    color: "primary",
  },
  {
    id: 1008,
    title: "SIP 2025",
    category: "Student Induction • Entrepreneurship",
    description:
      "SIP 2025 introduced students to the E-Cell entrepreneurial ecosystem and its opportunities for learning, experimentation, and growth.",
    date: "18 September 2025",
    location: "SVCE",
    participantsInfo:
      "E-Cell ecosystem · Events · Mentorship · Incubation · Industry collaborations · Hackathons · Pitching · Workshops · Community meetups · Builders Guild",
    image: "/events/sip-2025.png",
    color: "secondary",
  },
  {
    id: 1009,
    title: "Calibration'25 · E-Olympics",
    category: "Entrepreneurship • Strategy • Competition",
    description:
      "A business challenge focused on problem solving, strategic bidding, and creative business tasks.",
    date: "19 September 2025",
    time: "10:30 AM – 2:00 PM",
    location: "Biotech Seminar Hall",
    participantsInfo: "Calibration'25",
    image: "/events/calibration-25-collage.png",
    color: "primary",
  },
  {
    id: 1010,
    title: "Calibration'25 · Startup Showdown",
    category: "Entrepreneurship • Strategy • Competition",
    description:
      "A startup pitching challenge where participants presented and defended their ideas.",
    date: "20 September 2025",
    time: "10:45 AM – 1:45 PM",
    location: "CB 523–524",
    participantsInfo: "Calibration'25",
    image: "/events/calibration-25-collage.png",
    color: "secondary",
  },
  {
    id: 1011,
    title: "Technology Transfer Workshop",
    category: "Technology Transfer • IP • Commercialization",
    description:
      "A focused workshop exploring how technical innovations can move beyond prototypes toward technology transfer, intellectual property, and commercialization.",
    date: "23–24 September 2025",
    location: "Library Seminar Hall",
    participantsInfo:
      "Ideathon / Hackathon participants · Sarabesh Sriram, Founder & Partner, Stacia Corp",
    image: "/events/technology-transfer-workshop-collage.png",
    color: "accent",
  },
  {
    id: 1012,
    title: "Recruitment of E-Cell Core Members",
    category: "Community • Leadership • Recruitment",
    description:
      "The E-Cell core team recruitment process brought students into leadership and execution roles across the entrepreneurship ecosystem.",
    date: "2 October 2025",
    time: "8:30 AM – 4:30 PM",
    location: "Google Meet",
    participantsInfo:
      "25 new members · Marketing · Content · Social Media · Design · Developers · Executives",
    image: "/events/social-media-outreach.png",
    color: "primary",
  },
  {
    id: 1013,
    title: "E-Cell Inauguration Ceremony 2025–2026",
    category: "Inauguration • Guest Lecture • Entrepreneurship",
    description:
      "The E-Cell Inauguration Ceremony 2025–2026 marked the beginning of a new academic cycle of entrepreneurship activities and featured a guest lecture on the journey of building a startup.",
    date: "6 October 2025",
    time: "9:30 AM – 2:00 PM",
    location: "Library Seminar Hall",
    participantsInfo:
      "Ajay Prasath G.A., Founder & CEO, Loopmans Automation",
    image: "/events/inauguration-2025-26-group.png",
    color: "accent",
  },
  {
    id: 1014,
    title: "Builders Guild Website Launch",
    category: "Digital Platform • Mentorship • Entrepreneurship",
    description:
      "The Builders Guild website was launched as a structured digital space for practical mentorship, expert guidance, networking, and support throughout the entrepreneurial journey.",
    date: "2025–26",
    location: "SVCE Digital Platform",
    participantsInfo:
      "Ideation · Validation · Development · Scaling · Mentorship · Networking",
    image: "/events/builders-guild-website-launch.png",
    color: "secondary",
  },
  {
    id: 1015,
    title: "E-Cell Website Launch",
    category: "Digital Platform • Community",
    description:
      "The revamped E-Cell website was launched as a digital hub bringing together the organization's vision, mission, achievements, projects, events, and entrepreneurial ecosystem.",
    date: "2025–26",
    location: "Official E-Cell SVCE Website",
    participantsInfo: "Digital platform",
    image: "/events/ecell-website-launch.png",
    color: "primary",
  },
  {
    id: 1016,
    title: "Social Media Presence & Outreach Portfolio",
    category: "Community • Digital Outreach",
    description:
      "An outreach initiative focused on strengthening the digital presence of E-Cell and extending its entrepreneurship ecosystem, activities, and opportunities to a wider student community.",
    date: "2025–26",
    location: "Digital Outreach",
    participantsInfo: "E-Cell outreach portfolio",
    image: "/events/social-media-outreach.png",
    color: "secondary",
  },
];

const retainedRecentEvents = [
  ...recentEvents,
  ...events.filter((event) => [20, 21].includes(event.id)),
];

const historicalYears = ["2024", "2023", "2022"];

const academicYears = [
  { id: "2025-26", label: "2025–26" },
  { id: "2024-25", label: "2024–25" },
  { id: "2023-24", label: "2023–24" },
  { id: "archive", label: "Earlier Archive" },
];

const colorVariants = {
  primary:
    "border-[#F26A36]/30 bg-[#F26A36]/10 text-[#F26A36]",
  secondary:
    "border-[#315F91]/30 bg-[#315F91]/10 text-[#315F91] dark:text-[#79A6D4]",
  accent:
    "border-foreground/15 bg-foreground/[0.06] text-foreground/70",
};

function eventYear(event: Event) {
  const match = event.date.match(/20\d{2}/g);
  return match?.[match.length - 1] ?? "Earlier archive";
}

function SectionLabel({
  children,
  icon,
}: {
  children: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#F26A36]/25 bg-[#F26A36]/[0.07] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F26A36]">
      {icon}
      {children}
    </span>
  );
}

function EventCard({
  event,
  index,
  openEventId,
  onToggleParticipants,
  reduceMotion,
}: {
  event: Event;
  index: number;
  openEventId: number | null;
  onToggleParticipants: (id: number) => void;
  reduceMotion: boolean;
}) {
  const isFeatured = Boolean(event.featured);
  const hasParticipants = Boolean(
    event.participants && event.participants.length > 0,
  );

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reduceMotion ? 0 : 0.55,
        delay: reduceMotion ? 0 : (index % 3) * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-colors duration-300 hover:border-[#F26A36]/40 ${
        isFeatured ? "lg:col-span-2" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden bg-muted ${
          isFeatured ? "aspect-[16/9] sm:aspect-[21/9]" : "aspect-[16/10]"
        }`}
      >
        <Image
          src={event.image}
          alt={event.title}
          fill
          sizes={
            isFeatured
              ? "(max-width: 1024px) 100vw, 66vw"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20" />

        <div className="absolute left-4 right-4 top-4 z-10 flex flex-wrap items-start justify-between gap-2">
          <span
            className={`inline-flex max-w-full rounded-full border px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] backdrop-blur-md ${
              colorVariants[event.color]
            }`}
          >
            {event.category}
          </span>

          {isFeatured && (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/25 bg-black/35 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-[#F26A36]" />
              Featured
            </span>
          )}
        </div>

        <div className="absolute bottom-4 left-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">
          <span>{eventYear(event)}</span>
          <span className="h-1 w-1 rounded-full bg-[#F26A36]" />
          <span>E-Cell SVCE</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6 md:p-7">
        <div className="mb-4 flex items-start justify-between gap-3">
          <h3
            className={`font-heading font-bold leading-tight tracking-tight text-foreground transition-colors duration-300 group-hover:text-[#F26A36] ${
              isFeatured
                ? "text-2xl sm:text-3xl md:text-4xl"
                : "text-xl sm:text-2xl"
            }`}
          >
            {event.title}
          </h3>

          <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F26A36]" />
        </div>

        <p className="mb-6 text-sm leading-7 text-muted-foreground">
          {event.description}
        </p>

        <div className="mt-auto space-y-4">
          <div className="flex flex-wrap gap-x-5 gap-y-3 border-t border-border pt-4 text-xs text-muted-foreground">
            {event.date && (
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-3.5 w-3.5 shrink-0 text-[#F26A36]" />
                {event.date}
              </span>
            )}

            {event.time && (
              <span className="inline-flex items-center gap-2">
                <Clock3 className="h-3.5 w-3.5 shrink-0 text-[#F26A36]" />
                {event.time}
              </span>
            )}

            {event.location && (
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F26A36]" />
                {event.location}
              </span>
            )}
          </div>

          {event.participantsInfo && (
            <p className="border-l-2 border-[#F26A36]/50 pl-3 text-xs leading-relaxed text-muted-foreground">
              {event.participantsInfo}
            </p>
          )}

          {hasParticipants && (
            <div className="border-t border-border pt-4">
              <button
                type="button"
                onClick={() => onToggleParticipants(event.id)}
                aria-expanded={openEventId === event.id}
                className="inline-flex items-center gap-2 rounded-full border border-[#F26A36]/30 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F26A36] transition-colors hover:bg-[#F26A36]/10"
              >
                <Users className="h-3.5 w-3.5" />
                {openEventId === event.id
                  ? "Hide Participants"
                  : "View Participants"}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openEventId === event.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openEventId === event.id && (
                <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-background">
                  <table className="min-w-full text-left text-xs">
                    <thead className="border-b border-border text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                      <tr>
                        <th className="px-3 py-3">#</th>
                        <th className="px-3 py-3">Name / Team</th>
                        <th className="px-3 py-3">Class / Dept</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-border">
                      {event.participants?.map((participant, participantIndex) => (
                        <tr key={participant.id}>
                          <td className="px-3 py-3 font-mono text-[#F26A36]">
                            {String(participantIndex + 1).padStart(2, "0")}
                          </td>
                          <td className="px-3 py-3 font-semibold text-foreground">
                            {participant.name}
                            {participant.idea && (
                              <span className="mt-1 block text-[11px] font-normal text-muted-foreground">
                                {participant.idea}
                              </span>
                            )}
                          </td>
                          <td className="px-3 py-3 text-muted-foreground">
                            {participant.studentClass}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function EventsPage() {
  const [openEventId, setOpenEventId] = useState<number | null>(null);
  const [selectedAcademicYear, setSelectedAcademicYear] = useState("2025-26");

  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion === true;

  const eventsForYear = (year: string) => {
    if (year === "2025-26") return retainedRecentEvents;
    if (year === "2024-25") {
      return events.filter((event) => eventYear(event) === "2024");
    }
    if (year === "2023-24") {
      return events.filter((event) => eventYear(event) === "2023");
    }
    return events.filter((event) => eventYear(event) === "2022");
  };

  const renderEventCard = (event: Event, index: number) => (
    <EventCard
      key={event.id}
      event={event}
      index={index}
      openEventId={openEventId}
      onToggleParticipants={(id) =>
        setOpenEventId((previous) => (previous === id ? null : id))
      }
      reduceMotion={reduceMotion}
    />
  );

  const activeYearLabel =
    academicYears.find((year) => year.id === selectedAcademicYear)?.label ??
    "2025–26";

  return (
    <main
      id="main-content"
      className="page-container relative min-h-screen overflow-x-hidden bg-background text-foreground topographic-bg"
    >
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border px-6 pb-20 pt-36 sm:pt-40 md:px-12 md:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#F26A36]/[0.07] blur-[110px]" />
          <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#315F91]/[0.06] blur-[110px]" />
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.75 }}
          className="relative mx-auto max-w-7xl"
        >
          <div className="grid items-end gap-10 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <SectionLabel icon={<CalendarDays className="h-3 w-3" />}>
                E-CELL SVCE / EVENTS
              </SectionLabel>

              <h1 className="mt-8 max-w-5xl font-heading text-5xl font-bold leading-[0.98] tracking-[-0.055em] text-foreground sm:text-6xl md:text-7xl lg:text-[6.5rem]">
                IDEAS IN
                <br />
                <span className="text-[#F26A36]">MOTION.</span>
              </h1>
            </div>

            <div className="max-w-md lg:justify-self-end lg:pb-3">
              <p className="text-base leading-8 text-muted-foreground sm:text-lg">
                From startup pitches and innovation challenges to workshops,
                meetups and industry interactions, E-Cell SVCE creates
                experiences that turn ideas into action.
              </p>

              <a
                href="#event-archive"
                className="mt-7 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F26A36] transition-colors hover:text-foreground"
              >
                Explore the archive
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            <span>Learn through experience</span>
            <span className="hidden h-1 w-1 rounded-full bg-[#F26A36] sm:block" />
            <span>Build with community</span>
            <span className="hidden h-1 w-1 rounded-full bg-[#F26A36] sm:block" />
            <span>Connect with industry</span>
          </div>
        </motion.div>
      </section>

      {/* Event Archive */}
      <section
        id="event-archive"
        className="px-6 py-20 md:px-12 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-8 border-b border-border pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <SectionLabel icon={<Archive className="h-3 w-3" />}>
                BROWSE THE ARCHIVE
              </SectionLabel>

              <h2 className="mt-5 font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                Every experience
                <br className="hidden sm:block" /> leaves an impact.
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Academic years"
            >
              {academicYears.map((year) => {
                const isActive = selectedAcademicYear === year.id;

                return (
                  <button
                    key={year.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedAcademicYear(year.id);
                      setOpenEventId(null);
                    }}
                    className={`rounded-full border px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] transition-colors duration-300 ${
                      isActive
                        ? "border-[#F26A36] bg-[#F26A36] text-white"
                        : "border-border bg-transparent text-muted-foreground hover:border-[#F26A36]/50 hover:text-foreground"
                    }`}
                  >
                    {year.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#F26A36]" />
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
                Academic year
              </p>
              <span className="font-heading text-lg font-bold text-foreground">
                {activeYearLabel}
              </span>
            </div>

            <p className="text-xs text-muted-foreground">
              {eventsForYear(selectedAcademicYear).length} events and
              initiatives
            </p>
          </div>

          <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {eventsForYear(selectedAcademicYear).map((event, index) =>
              renderEventCard(event, index),
            )}
          </div>

          {eventsForYear(selectedAcademicYear).length === 0 && (
            <div className="rounded-2xl border border-border bg-card px-6 py-16 text-center">
              <p className="font-heading text-xl font-bold">
                No events found for this period.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Explore another academic year to browse more E-Cell activities.
              </p>
            </div>
          )}

          {/* Historical Archive */}
          {selectedAcademicYear === "2025-26" && (
            <section className="mt-28 border-t border-border pt-16">
              <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <SectionLabel icon={<Archive className="h-3 w-3" />}>
                    FROM THE ARCHIVES
                  </SectionLabel>

                  <h2 className="mt-5 font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                    Looking back.
                    <br />
                    <span className="text-muted-foreground">
                      Moving forward.
                    </span>
                  </h2>
                </div>

                <p className="max-w-sm text-sm leading-7 text-muted-foreground">
                  A collection of earlier initiatives, competitions and
                  experiences that helped shape the E-Cell community.
                </p>
              </div>

              <div className="space-y-20">
                {historicalYears.map((year) => {
                  const yearEvents = events.filter(
                    (event) => eventYear(event) === year,
                  );

                  return (
                    <div key={year}>
                      <div className="mb-7 flex items-center gap-4">
                        <h3 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                          {year}
                        </h3>

                        <div className="h-px flex-1 bg-border" />

                        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                          {String(yearEvents.length).padStart(2, "0")}{" "}
                          {yearEvents.length === 1 ? "EVENT" : "EVENTS"}
                        </span>
                      </div>

                      <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                        {yearEvents.map((event, index) =>
                          renderEventCard(event, index),
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Final CTA */}
          <section className="relative mt-28 overflow-hidden rounded-3xl border border-[#F26A36]/25 bg-card px-7 py-14 sm:px-12 sm:py-16 md:px-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-[#F26A36]/10 blur-[90px]"
            />

            <div className="relative z-10 max-w-3xl">
              <SectionLabel>BE PART OF WHAT'S NEXT</SectionLabel>

              <h2 className="mt-7 font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
                Your idea could be
                <br />
                <span className="text-[#F26A36]">the next big thing.</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                Explore the E-Cell ecosystem, connect with the community and
                take the first step towards building something meaningful.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-3 rounded-full bg-[#F26A36] px-7 py-3.5 text-[10px] font-bold uppercase tracking-[0.17em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#df5928]"
                >
                  Explore the Ecosystem
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 rounded-full border border-border px-7 py-3.5 text-[10px] font-bold uppercase tracking-[0.17em] text-foreground transition-colors hover:border-[#F26A36]/50 hover:text-[#F26A36]"
                >
                  Join E-Cell
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
