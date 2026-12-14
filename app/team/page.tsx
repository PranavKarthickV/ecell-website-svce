"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Linkedin, Github } from "lucide-react";
import { motion } from "framer-motion";

type TeamMember = {
  id: number
  name: string
  position: string
  team: string
  domain: string
  image: string
  bio?: string
  linkedin?: string
  github?: string
  imagePosition?: string
  imageFit?: "cover" | "contain"
}

const teamMembers: TeamMember[] = [
  {
    "id": 1,
    "name": "Baarath Arumugaraja",
    "position": "President",
    "team": "Board Members / Leadership",
    "domain": "CSE - 4th Year",
    "image": "/teams/2026/baarath_arumugaraja.jpg",
    "bio": "Just a chill guy with a curious mind and a questionable sleep schedule.",
    "linkedin": "https://www.linkedin.com/in/baarath-arumugaraja-7a8820329/"
  },
  {
    "id": 2,
    "name": "Janani T",
    "position": "Vice President",
    "team": "Board Members / Leadership",
    "domain": "CSE - 4th Year",
    "image": "/teams/2026/janani_t.jpg",
    "bio": "< Dream it | Chase it | Live it > Running out of time ??",
    "linkedin": "https://www.linkedin.com/in/janani-t-bb507a29a",
    "github": "https://github.com/JananiTcoder"
  },
  {
    "id": 3,
    "name": "Harshith Bubalan",
    "position": "Secretary",
    "team": "Board Members / Leadership",
    "domain": "MNA - 4th Year",
    "image": "/teams/2026/harshith_bubalan.jpg",
    "bio": "?",
    "linkedin": "https://www.linkedin.com/in/harshith-bubalan-9b3588284",
    "github": "https://github.com/Harshith-bubalan",
    "imagePosition": "center 42%"
  },
  {
    "id": 4,
    "name": "Sankara Narayanan S",
    "position": "CEO",
    "team": "Board Members / Leadership",
    "domain": "Biotech - 4th Year",
    "image": "/teams/2026/sankara_narayanan_s.jpg",
    "bio": "Becoming the entrepreneur I aspire to be."
  },
  {
    "id": 5,
    "name": "Abijith P",
    "position": "COO",
    "team": "Board Members / Leadership",
    "domain": "CSE - 4th Year",
    "image": "/teams/2026/abijith_p.jpg",
    "linkedin": "https://www.linkedin.com/in/abijith-prashanth-064206321"
  },
  {
    "id": 6,
    "name": "Tharun S",
    "position": "Creative Director",
    "team": "Board Members / Leadership",
    "domain": "MNA - 3rd Year",
    "image": "/teams/2026/tharun_s.jpg",
    "bio": "Figuring it out ??",
    "linkedin": "https://www.linkedin.com/in/tharun-somasundaram",
    "imagePosition": "center 40%"
  },
  {
    "id": 7,
    "name": "Sudish M",
    "position": "CTO",
    "team": "Board Members / Leadership",
    "domain": "CSE - 4th Year",
    "image": "/teams/2026/sudish_m.jpg",
    "bio": "Trying to do better.",
    "linkedin": "https://in.linkedin.com/in/sudish-mohan-14a21331a",
    "imagePosition": "center 30%"
  },
  {
    "id": 8,
    "name": "Thoufikur Rahaman Y",
    "position": "CDO",
    "team": "Board Members / Leadership",
    "domain": "EEE - 3rd Year",
    "image": "/teams/design/THOUFIKUR RAHAMAN.webp",
    "linkedin": "https://www.linkedin.com/in/thoufikur-rahaman-y-9a66a0388",
    "github": "https://github.com/THOUFIKUR"
  },
  {
    "id": 9,
    "name": "Balakrishnan.R",
    "position": "DOI",
    "team": "Board Members / Leadership",
    "domain": "AI&DS - 4th Year",
    "image": "/teams/2026/balakrishnan_r.jpg",
    "bio": "Analytics, podcaster, and startup enthusiast�building things and surviving life.",
    "linkedin": "https://www.linkedin.com/in/balakrishnan-r-5a1006278",
    "github": "https://github.com/BalaKrishnan1708",
    "imagePosition": "center 70%"
  },
  {
    "id": 10,
    "name": "Madhav Krishna",
    "position": "Community Captain",
    "team": "Leaders / Representatives",
    "domain": "CSE - 3rd Year",
    "image": "/teams/2026/madhav_krishna.jpg",
    "bio": "??",
    "linkedin": "https://www.linkedin.com/in/madhav-krishna-jps/"
  },
  {
    "id": 11,
    "name": "Shree Varshini M",
    "position": "EPIC Representative",
    "team": "Leaders / Representatives",
    "domain": "ECE - 4th Year",
    "image": "/teams/committee/CEO.webp",
    "linkedin": "https://www.linkedin.com/in/shree-varshini-m-533b08304"
  },
  {
    "id": 12,
    "name": "Sri bharathi R",
    "position": "Executive Lead",
    "team": "Leaders / Representatives",
    "domain": "MNA - 3rd Year",
    "image": "/teams/executive/SRI BHARATHI.webp",
    "bio": "Grounded in independence, rising through the chaos, unstoppable when provoked by a challenge"
  },
  {
    "id": 13,
    "name": "Kayal Nethra K",
    "position": "CMO",
    "team": "Leaders / Representatives",
    "domain": "CSE - 3rd Year",
    "image": "/teams/marketing/KAYAL NETHRA.webp",
    "bio": "Im not everyones cup of tea. Id rather be champagne.",
    "linkedin": "https://www.linkedin.com/in/kayal-nethra-k-cse-36150b332",
    "imagePosition": "center 65%"
  },
  {
    "id": 14,
    "name": "K Buvaneswaran",
    "position": "Tech Lead",
    "team": "Leaders / Representatives",
    "domain": "ECE - 3rd Year",
    "image": "/teams/2026/k_buvaneswaran.jpg",
    "bio": "A Person who loves coding, AI/ML, and building tech projects. Excited to be the Tech Lead and bring my skills to the team!",
    "linkedin": "https://www.linkedin.com/in/buvaneswaran-kannan-6114a8333",
    "github": "https://github.com/BuvaneswaranK306",
    "imagePosition": "center 60%"
  },
  {
    "id": 15,
    "name": "Seyed Mohamed MF",
    "position": "Design Lead",
    "team": "Leaders / Representatives",
    "domain": "MNA - 4th Year",
    "image": "/teams/design/SEYED MOHAMED .webp",
    "bio": "Designing dreams, leading teams, breaking the mundane.",
    "linkedin": "https://www.linkedin.com/in/seyed-mohamed-0a4172315"
  },
  {
    "id": 16,
    "name": "Yogavarthanee R",
    "position": "Executive Team",
    "team": "Executive Team",
    "domain": "Chemical Engineering - 3rd Year",
    "image": "/teams/executive/YOGAVARTHANEE.webp",
    "bio": "Driven by potential, powered by strong management skills, and always ready to turn ideas into action."
  },
  {
    "id": 17,
    "name": "Jai Ganesh S",
    "position": "Executive Team",
    "team": "Executive Team",
    "domain": "AI&DS - 3rd Year",
    "image": "/teams/2026/jai_ganesh_s.jpg",
    "bio": "Passionate about AI, innovation, and entrepreneurship. I enjoy turning ideas into impactful solutions and collaborating with like-minded people.",
    "linkedin": "https://www.linkedin.com/in/jai-ganesh0310",
    "github": "https://github.com/jaiganeshsathiyendiran-a11y"
  },
  {
    "id": 18,
    "name": "Hayagreeva L",
    "position": "Executive Team",
    "team": "Executive Team",
    "domain": "Biotech - 2nd Year",
    "image": "/teams/2026/hayagreeva_l.jpg",
    "bio": "A student who is always open to communication and is eager to know the essence of entrepreneurship while travelling with like-minded peers",
    "linkedin": "https://www.linkedin.com/in/hayagreeva-l-95a459382"
  },
  {
    "id": 19,
    "name": "Prithish A S",
    "position": "Executive Team",
    "team": "Executive Team",
    "domain": "CSE - 2nd Year",
    "image": "/teams/2026/prithish_a_s.jpg",
    "bio": "here for the plot"
  },
  {
    "id": 20,
    "name": "Aravindar APS",
    "position": "Marketing Team Member",
    "team": "Marketing Team",
    "domain": "Mechanical - 2nd Year",
    "image": "/teams/2026/aravindar_aps.jpg",
    "bio": "Seize the day"
  },
  {
    "id": 21,
    "name": "TJ Saattviki",
    "position": "Marketing Team Member",
    "team": "Marketing Team",
    "domain": "ECE - 2nd Year",
    "image": "/teams/2026/tj_saattviki.jpg",
    "bio": "Just a little chaos, a lot of dreams, and a story still unfolding...."
  },
  {
    "id": 22,
    "name": "Shivani shri R D",
    "position": "Marketing Team Member",
    "team": "Marketing Team",
    "domain": "EEE - 2nd Year",
    "image": "/teams/2026/shivani_shri_r_d.jpg",
    "bio": "I�m an innovative and curious learner passionate about entrepreneurship, problem-solving, leadership, and transforming ideas into impactful real-world solutions.",
    "linkedin": "https://www.linkedin.com/in/shivani-shri-r-d-34636b397",
    "github": "https://github.com/shivanishri2110-maker"
  },
  {
    "id": 23,
    "name": "Vaishali",
    "position": "Design Team Member",
    "team": "Design Team",
    "domain": "CSE - 3rd Year",
    "image": "/teams/design/VAISHALI .webp",
    "linkedin": "https://www.linkedin.com/in/vaishali-v"
  },
  {
    "id": 24,
    "name": "Yogendra SK",
    "position": "Design Team Member",
    "team": "Design Team",
    "domain": "Mechanical - 3rd Year",
    "image": "/teams/design/YOGENDRA.webp",
    "linkedin": "https://www.linkedin.com/in/yogendra-b19ba032b"
  },
  {
    "id": 25,
    "name": "Rithik Nishal.L",
    "position": "Design Team Member",
    "team": "Design Team",
    "domain": "CSE - 2nd Year",
    "image": "/teams/2026/rithik_nishal_l.jpg",
    "bio": "Juggling deadlines, designs, and college life�with a little creativity in between.\n Always learning, always creating.",
    "github": "https://github.com/Rithik-NL03"
  },
  {
    "id": 26,
    "name": "Akshaya Venkatesh",
    "position": "Design Team Member",
    "team": "Design Team",
    "domain": "EEE - 2nd Year",
    "image": "/teams/2026/akshaya_venkatesh.jpg",
    "bio": "just a girl who started using canva during lock down for youtube videos"
  },
  {
    "id": 27,
    "name": "Vippin Antony",
    "position": "Creative Team Member",
    "team": "Creative Team",
    "domain": "CSE - 2nd Year",
    "image": ""
  },
  {
    "id": 28,
    "name": "Naren Annamalai A",
    "position": "Creative Team Member",
    "team": "Creative Team",
    "domain": "IT - 2nd Year",
    "image": ""
  },
  {
    "id": 29,
    "name": "Harshini Devi U",
    "position": "Creative Team Member",
    "team": "Creative Team",
    "domain": "ECE - 2nd Year",
    "image": "/teams/2026/harshini_devi_u.jpg",
    "bio": "Video editor, artist, and full-time side quest collector�trying random creative things until one of them turns into a business."
  },
  {
    "id": 30,
    "name": "Chalakesh S K",
    "position": "Community Manager",
    "team": "Community Team",
    "domain": "Chemical Engineering - 3rd Year",
    "image": "/teams/community/CHALAKESH.webp",
    "bio": "A core introvert stepping out of my shell to connect people, build communities, and bridge the gap between our audience and entrepreneurship."
  },
  {
    "id": 31,
    "name": "Kamalina K",
    "position": "Community Manager",
    "team": "Community Team",
    "domain": "ECE - 3rd Year",
    "image": "/teams/community/KAMALINA.webp",
    "bio": "Need Money",
    "linkedin": "https://www.linkedin.com/in/kamalina-k-ece-14a39435a"
  },
  {
    "id": 32,
    "name": "Kaviyarasan S",
    "position": "Community Manager",
    "team": "Community Team",
    "domain": "EEE - 3rd Year",
    "image": "/teams/2026/kaviyarasan_s.jpg",
    "bio": "I'm dumb"
  },
  {
    "id": 33,
    "name": "Madhushalani S",
    "position": "Community Manager",
    "team": "Community Team",
    "domain": "Biotech - 2nd Year",
    "image": "/teams/2026/madhushalani_s.jpg",
    "bio": "A little creative, a little chaotic, and always curious � figuring things out, trying new things, and occasionally turning them into something meaningful."
  },
  {
    "id": 34,
    "name": "ES Nishitha",
    "position": "Community Manager",
    "team": "Community Team",
    "domain": "ECE - 2nd Year",
    "image": "/teams/2026/es_nishitha.jpg",
    "linkedin": "https://www.linkedin.com/in/nishitha-es-2887b2377"
  },
  {
    "id": 35,
    "name": "Jefina Giftlin J",
    "position": "Content Team Member",
    "team": "Content Team",
    "domain": "Biotech - 3rd Year",
    "image": "/teams/2026/jefina_giftlin_j.jpg",
    "bio": "A curious mind, a creative side, and plenty of ideas � with a little bit of chaos along the way.",
    "linkedin": "https://www.linkedin.com/in/jefina-giftlin-j-b1b696326",
    "github": "https://github.com/Jefina08"
  },
  {
    "id": 36,
    "name": "Harshitha H",
    "position": "Content Team Member",
    "team": "Content Team",
    "domain": "Biotech - 2nd Year",
    "image": "/teams/2026/harshitha_h.jpg",
    "bio": "A cheerful student and a graceful classical dancer who loves to meet new people, try new things and make every experience a memorable one"
  },
  {
    "id": 37,
    "name": "Perumal P",
    "position": "Tech Team Member",
    "team": "Tech Team",
    "domain": "ECE - 2nd Year",
    "image": "/teams/2026/perumal_p.jpg",
    "bio": "Dream big, start small, and keep trying. Every idea has the power to become something meaningful.",
    "linkedin": "https://tinyurl.com/3vvmdd22"
  },
  {
    "id": 38,
    "name": "Pranav Karthick V",
    "position": "Tech Team Member",
    "team": "Tech Team",
    "domain": "ECE - 2nd Year",
    "image": "/teams/2026/pranav_karthick_v.jpg",
    "bio": "�Think less about fitting into the world, and more about what you can add to it.�That�s the mindset I bring when I build, experiment, and explore entrepreneurship.",
    "linkedin": "https://www.linkedin.com/in/pranav-karthick-v-632680371",
    "github": "https://github.com/PranavKarthickV"
  },
  {
    "id": 39,
    "name": "Antony Abishek A",
    "position": "Tech Mentor",
    "team": "Tech Mentor",
    "domain": "CSE - 4th Year",
    "image": "/teams/2026/antony_abishek_a.jpg",
    "bio": "Passionate about technology and always eager to learn, build, and help others grow."
  }
]

const facultyMembers: TeamMember[] = [
  {
    id: 101,
    name: "Dr. S. Ilaiyavel",
    position: "Manager & Professor",
    team: "Faculty Advisory Council",
    domain: "Department of Mechanical Engineering",
    image: "/teams/managers/ilayavel.webp",
    bio: "Providing administrative guidance, institutional backing, and mentorship to E-Cell SVCE.",
    imagePosition: "center 20%",
  },
  {
    id: 102,
    name: "Mr. V. Senthill Velan",
    position: "Manager & Assistant Professor",
    team: "Faculty Advisory Council",
    domain: "Department of Mechanical Engineering",
    image: "/teams/managers/sentilvelan.webp",
    bio: "Guiding student entrepreneurship initiatives, incubation programs, and project facilitation at SVCE.",
    imagePosition: "center 15%",
  },
]

const groupedTeamMembers = teamMembers.reduce(
  (acc, member) => {
    if (!acc[member.team]) {
      acc[member.team] = []
    }
    acc[member.team].push(member)
    return acc
  },
  {} as Record<string, TeamMember[]>,
)

const boardMembers = teamMembers.filter(
  (member) => member.team === "Board Members / Leadership",
)

const leadMembers = teamMembers.filter(
  (member) => member.team === "Leaders / Representatives",
)

const execMembers = teamMembers.filter(
  (member) => member.team === "Executive Team",
)

const techMentorMembers = teamMembers.filter(
  (member) => member.team === "Tech Mentor",
)

const departmentalGroups = [
  "Marketing Team",
  "Design Team",
  "Creative Team",
  "Community Team",
  "Content Team",
  "Tech Team",
]


function TeamMemberCard({ member }: { member: TeamMember }) {
  const initials = member.name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
      className="group min-w-0"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        {member.image ? (
          <Image
            src={member.image}
            alt={member.name}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.045]"
            style={{
              objectPosition: member.imagePosition || "center top",
              objectFit: member.imageFit || "cover",
            }}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-muted">
            <span className="font-heading text-5xl font-bold tracking-tighter text-[#F26A36]">
              {initials}
            </span>
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />

        <div className="absolute left-4 top-4">
          <span className="inline-flex bg-[#F26A36] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.15em] text-white">
            {member.position}
          </span>
        </div>

        {(member.linkedin || member.github) && (
          <div className="absolute bottom-4 right-4 flex items-center gap-2">
            {member.linkedin && (
              <Link
                href={member.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`LinkedIn profile of ${member.name}`}
                className="flex h-9 w-9 items-center justify-center bg-background text-foreground transition-colors hover:bg-[#F26A36] hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
            )}

            {member.github && (
              <Link
                href={member.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`GitHub profile of ${member.name}`}
                className="flex h-9 w-9 items-center justify-center bg-background text-foreground transition-colors hover:bg-[#F26A36] hover:text-white"
              >
                <Github className="h-4 w-4" />
              </Link>
            )}
          </div>
        )}
      </div>

      <div className="border-b border-border py-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-heading text-lg font-bold leading-tight tracking-tight text-foreground transition-colors group-hover:text-[#F26A36] sm:text-xl">
              {member.name}
            </h3>

            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#F26A36]">
              {member.domain}
            </p>
          </div>

          <span className="mt-1 shrink-0 text-[10px] tabular-nums text-muted-foreground">
            {String(member.id).padStart(2, "0")}
          </span>
        </div>

        {member.bio && (
          <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
            {member.bio}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-4 sm:hidden">
          {member.linkedin && (
            <Link
              href={member.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground hover:text-[#F26A36]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </Link>
          )}

          {member.github && (
            <Link
              href={member.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground hover:text-[#F26A36]"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  )
}


function TeamSection({
  title,
  eyebrow,
  members,
  sectionId,
  sectionNumber,
}: {
  title: string
  eyebrow: string
  members: TeamMember[]
  sectionId: string
  sectionNumber: string
}) {
  if (!members.length) return null

  return (
    <section
      id={sectionId}
      className="scroll-mt-32 border-b border-[#171717]/15 py-16 sm:py-20"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#F26A36]">
            {sectionNumber} / {eyebrow}
          </p>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl md:text-5xl">
            {title}
          </h2>
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#171717]/45">
          {String(members.length).padStart(2, "0")}{" "}
          {members.length === 1 ? "Member" : "Members"}
        </p>
      </div>

      <div
        className={`grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 ${
          members.length === 1
            ? "max-w-sm"
            : members.length === 2
              ? "max-w-3xl"
              : members.length === 3
                ? "max-w-5xl"
                : "lg:grid-cols-4"
        }`}
      >
        {members.map((member) => (
          <TeamMemberCard key={member.id} member={member} />
        ))}
      </div>
    </section>
  )
}



export default function TeamPage() {
  const directory = [
    { id: "faculty", name: "Faculty Advisory Council", members: facultyMembers },
    { id: "board", name: "Board Members", members: boardMembers },
    { id: "leadership", name: "Leaders & Representatives", members: leadMembers },
    { id: "executive", name: "Executive Team", members: execMembers },
    ...departmentalGroups.map((group) => ({
      id: group.toLowerCase().replace(/\s+/g, "-"),
      name: group,
      members: groupedTeamMembers[group] ?? [],
    })),
    { id: "mentor", name: "Tech Mentor", members: techMentorMembers },
  ]

  const [selectedTeam, setSelectedTeam] = useState("faculty")

  const activeTeam =
    directory.find((team) => team.id === selectedTeam) ?? directory[0]

  return (
    <main className="page-container overflow-x-hidden bg-background text-foreground">

      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-16 pt-36 sm:px-10 sm:pb-20 md:px-16 lg:px-20">
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-16 select-none font-heading text-[18rem] font-bold leading-none tracking-tighter text-foreground/[0.035] sm:text-[28rem]"
        >
          26
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px]">
          <div className="mb-12 flex flex-wrap items-center gap-3">
            <span className="h-2 w-2 bg-[#F26A36]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#F26A36]">
              E-CELL SVCE / OUR PEOPLE
            </p>
            <span className="h-px w-10 bg-border" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Academic Year 2026–27
            </p>
          </div>

          <h1 className="max-w-6xl font-heading text-[clamp(3.8rem,10vw,9.5rem)] font-bold uppercase leading-[0.82] tracking-[-0.075em]">
            MEET THE
            <br />
            PEOPLE
            <br />
            <span className="text-[#F26A36]">BEHIND IT.</span>
          </h1>

          <div className="mt-14 flex flex-col justify-between gap-8 border-t border-border pt-7 md:flex-row md:items-end">
            <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              The people behind every idea, initiative, and experience
              at E-Cell SVCE. Meet the leaders, creators, and teams
              building an entrepreneurial community on campus.
            </p>

            <div className="flex items-center gap-4">
              <span className="font-heading text-5xl font-bold tracking-tighter">
                {String(teamMembers.length + facultyMembers.length).padStart(2, "0")}
              </span>
              <span className="max-w-[100px] text-[9px] font-bold uppercase leading-relaxed tracking-[0.16em] text-muted-foreground">
                People in our ecosystem
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM DIRECTORY */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 md:px-16 lg:px-20">

          <div className="mb-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#F26A36]">
              EXPLORE OUR PEOPLE
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Meet the teams.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
              Select a team to discover its members, roles, and backgrounds.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">

            {/* LEFT: TEAM LIST */}
            <aside className="h-fit lg:sticky lg:top-28">
              <div className="mb-4 flex items-center justify-between border-b border-border pb-4">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  Teams & Departments
                </h3>
                <span className="text-[10px] tabular-nums text-muted-foreground">
                  {String(directory.length).padStart(2, "0")}
                </span>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
                {directory.map((team, index) => {
                  const isActive = selectedTeam === team.id

                  return (
                    <button
                      key={team.id}
                      type="button"
                      onClick={() => setSelectedTeam(team.id)}
                      aria-pressed={isActive}
                      className={`group flex min-w-[220px] items-center justify-between gap-3 border px-4 py-4 text-left transition-all lg:min-w-0 ${
                        isActive
                          ? "border-[#F26A36] bg-[#F26A36] text-white"
                          : "border-transparent bg-muted/40 text-foreground hover:border-border hover:bg-muted"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span
                          className={`text-[10px] font-bold tabular-nums ${
                            isActive ? "text-white/70" : "text-[#F26A36]"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="text-xs font-semibold leading-snug">
                          {team.name}
                        </span>
                      </span>

                      <span
                        className={`shrink-0 text-[10px] font-bold tabular-nums ${
                          isActive ? "text-white" : "text-muted-foreground"
                        }`}
                      >
                        {String(team.members.length).padStart(2, "0")}
                      </span>
                    </button>
                  )
                })}
              </div>
            </aside>

            {/* RIGHT: SELECTED TEAM MEMBERS */}
            <div className="min-w-0">
              <div className="mb-8 flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
                <div>
                  <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F26A36]">
                    SELECTED TEAM / {String(directory.findIndex((t) => t.id === selectedTeam) + 1).padStart(2, "0")}
                  </p>

                  <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                    {activeTeam.name}
                  </h2>
                </div>

                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {String(activeTeam.members.length).padStart(2, "0")}{" "}
                  {activeTeam.members.length === 1 ? "Member" : "Members"}
                </p>
              </div>

              <motion.div
                key={selectedTeam}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3"
              >
                {activeTeam.members.map((member) => (
                  <TeamMemberCard key={member.id} member={member} />
                ))}
              </motion.div>

              {activeTeam.members.length === 0 && (
                <p className="py-16 text-sm text-muted-foreground">
                  No members are currently listed for this team.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* JOIN THE TEAM */}
      <section className="mt-16 bg-[#F26A36] px-6 py-20 text-white sm:px-10 md:px-16 md:py-28 lg:px-20">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-10 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.25em] text-white/75">
              YOUR STORY STARTS HERE
            </p>

            <h2 className="font-heading text-5xl font-bold uppercase leading-[0.9] tracking-[-0.06em] sm:text-6xl md:text-8xl">
              MAKE ROOM
              <br />
              FOR YOUR
              <br />
              <span className="text-[#171717]">IDEAS.</span>
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-7 text-white/85">
              Have something to build, something to learn, or a community
              you want to be part of? There is a place for you at E-Cell SVCE.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-fit items-center gap-8 border-b border-white/60 pb-3 text-xs font-bold uppercase tracking-[0.2em] transition-colors hover:border-[#171717]"
          >
            Get Involved
            <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </Link>
        </div>
      </section>
    </main>
  )
}
