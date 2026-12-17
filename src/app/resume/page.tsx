
"use client";

import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";

import {
  Home,
  Download,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

// ==============================
// TECHNICAL SKILLS
// ==============================

const skills = [
  {
    category: "Frontend Development",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    category: "Backend Development",
    items: ["Node.js", "Express.js", "PHP", "REST API"],
  },
  {
    category: "Database",
    items: ["MySQL", "PostgreSQL", "Prisma"],
  },
  {
    category: "Programming",
    items: ["C", "C++", "Data Structures", "Algorithms"],
  },
  {
    category: "Tools & Others",
    items: ["Git", "GitHub", "MS Office", "Problem Solving"],
  },
];

// ==============================
// EDUCATION
// ==============================

const education = [
  {
    degree: "Bachelor of Science",
    subject: "Computer Science and Engineering",
    institution: "Port City International University",
    year: "2023",
    result: "CGPA 2.91 / 4.00",
  },
  {
    degree: "Higher Secondary Certificate",
    subject: "Science",
    institution: "Rangamati Govt. College",
    year: "2017",
    result: "GPA 2.17 / 5.00",
  },
  {
    degree: "Secondary School Certificate",
    subject: "Science",
    institution: "Singhinala High School",
    year: "2015",
    result: "GPA 4.33 / 5.00",
  },
];

// ==============================
// PROJECTS
// ==============================

const projects = [
  {
    title: "Vehicle Rental System",
    description:
      "A web application designed to simplify vehicle rental management and booking.",
    github:
      "https://github.com/BiporshiChakma/VehicleRentalSystem",
  },
  {
    title: "Boibazar",
    description:
      "A web-based book marketplace project focused on making book discovery easier.",
    github:
      "https://github.com/BiporshiChakma/Boibazar",
  },
];

// ==============================
// REUSABLE SECTION
// ==============================

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="resume-section">
      <h2 className="section-title">{title}</h2>
      {children}
    </section>
  );
}

// ==============================
// MAIN RESUME COMPONENT
// ==============================

export default function Resume() {
  return (
    <main className="min-h-screen bg-[#eef1f5] px-4 py-8 sm:px-8">

      {/* TOP NAVIGATION BUTTONS */}

      <div className="mx-auto mb-6 flex max-w-[850px] items-center justify-between gap-3 print:hidden">

        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600"
        >
          <Home
            size={17}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          Home
        </Link>

        <a
          href="/resume.pdf"
          download="Biporshi-Chakma-Resume.pdf"
          className="group inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
        >
          <Download
            size={17}
            className="transition-transform duration-300 group-hover:translate-y-0.5"
          />
          Download PDF
        </a>

      </div>

      {/* RESUME DOCUMENT */}

      <article className="resume-page mx-auto max-w-[850px] overflow-hidden bg-white shadow-xl">

        {/* HEADER */}

        <header className="relative overflow-hidden bg-[#142438] px-7 py-10 text-white sm:px-12 sm:py-12">

          <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-blue-500/10" />

          <div className="absolute -right-5 top-20 h-32 w-32 rounded-full border border-blue-400/20" />

          <div className="relative z-10 flex flex-col-reverse items-start justify-between gap-7 sm:flex-row sm:items-center">

            {/* LEFT CONTENT */}

            <div className="min-w-0 flex-1">

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-blue-300">
                Developer Resume
              </p>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                Biporshi Chakma
              </h1>

              <h2 className="mt-3 text-lg font-medium text-blue-200">
                Web Developer | React | Next.js | TypeScript
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">
                Computer Science and Engineering graduate passionate
                about building modern, responsive, and user-friendly
                web applications.
              </p>

              {/* CONTACT INFORMATION */}

              <div className="mt-7 grid gap-4 text-sm text-slate-200 sm:grid-cols-2">

                <a
                  href="mailto:biporshichakma277@gmail.com"
                  className="flex items-center gap-2 transition hover:text-blue-300"
                >
                  <Mail size={16} className="shrink-0 text-blue-300" />
                  biporshichakma277@gmail.com
                </a>

                <a
                  href="tel:+8801646072476"
                  className="flex items-center gap-2 transition hover:text-blue-300"
                >
                  <Phone size={16} className="shrink-0 text-blue-300" />
                  +880 1646-072476
                </a>

                <span className="flex items-center gap-2">
                  <MapPin size={16} className="shrink-0 text-blue-300" />
                  Bangladesh
                </span>

                <a
                  href="https://github.com/BiporshiChakma"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 transition hover:text-blue-300"
                >
                  <FaGithub size={16} className="shrink-0 text-blue-300" />
                  github.com/BiporshiChakma
                </a>

              </div>
            </div>

            {/* PROFILE IMAGE */}

            <div className="relative mx-auto shrink-0 sm:mx-0">

              <div className="absolute -inset-2 rounded-2xl border border-blue-400/40" />

              <Image
                src="/myphoto.png"
                alt="Biporshi Chakma"
                width={150}
                height={175}
                priority
                className="relative h-[150px] w-[130px] rounded-xl border-2 border-white/80 object-cover shadow-2xl sm:h-[175px] sm:w-[150px]"
              />

            </div>

          </div>
        </header>

        {/* MAIN CONTENT */}

        <div className="grid gap-9 px-7 py-9 sm:grid-cols-[1.55fr_1fr] sm:gap-10 sm:px-12 sm:py-11">

          {/* LEFT COLUMN */}

          <div>

            {/* PROFESSIONAL SUMMARY */}

            <Section title="Professional Summary">

              <p className="text-sm leading-7 text-slate-600 text-justify">
                A motivated CSE graduate with a strong foundation
                in programming, frontend development, backend
                development, and database management. Familiar
                with React, Next.js, TypeScript, Node.js,
                Express.js, and modern web technologies.
                Interested in developing practical software
                solutions, learning new technologies, and
                contributing to collaborative development teams.
              </p>

            </Section>

            {/* FEATURED PROJECTS */}

            <Section title="Featured Projects">

              <div className="space-y-6">

                {projects.map((project) => (
                  <div
                    key={project.title}
                    className="project-item"
                  >

                    <div className="flex items-start justify-between gap-3">

                      <h3 className="font-bold text-slate-800">
                        {project.title}
                      </h3>

                      <span className="text-xs font-semibold text-blue-600">
                        PROJECT
                      </span>

                    </div>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {project.description}
                    </p>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 transition hover:text-blue-900 hover:underline"
                    >
                      <FaGithub size={14} />
                      View on GitHub
                      <ExternalLink size={12} />
                    </a>

                  </div>
                ))}

              </div>

            </Section>

            {/* EDUCATION */}

            <Section title="Education">

              <div className="space-y-6">

                {education.map((item) => (
                  <div
                    key={item.degree}
                    className="education-item"
                  >

                    <div className="flex items-start justify-between gap-2">

                      <h3 className="font-bold text-slate-800">
                        {item.degree}
                      </h3>

                      <span className="shrink-0 text-xs font-semibold text-blue-700">
                        {item.year}
                      </span>

                    </div>

                    <p className="mt-1 text-sm text-slate-600">
                      {item.subject}
                    </p>

                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {item.institution}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {item.result}
                    </p>

                  </div>
                ))}

              </div>

            </Section>

          </div>

          {/* RIGHT COLUMN */}

          <aside>

            {/* TECHNICAL SKILLS */}

            <Section title="Technical Skills">

              <div className="space-y-5">

                {skills.map((skill) => (
                  <div key={skill.category}>

                    <h3 className="mb-2 text-sm font-bold text-slate-800">
                      {skill.category}
                    </h3>

                    <div className="flex flex-wrap gap-2">

                      {skill.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-blue-100 hover:text-blue-700"
                        >
                          {item}
                        </span>
                      ))}

                    </div>

                  </div>
                ))}

              </div>

            </Section>

            {/* CORE STRENGTHS */}

            <Section title="Core Strengths">

              <ul className="space-y-3 text-sm leading-6 text-slate-600">
                <li>• Problem-solving and analytical thinking</li>
                <li>• Quick learning and adaptability</li>
                <li>• Teamwork and communication</li>
                <li>• Time management and organization</li>
                <li>• Continuous learning</li>
              </ul>

            </Section>

            {/* LANGUAGES */}

            <Section title="Languages">

              <div className="space-y-3 text-sm">

                <div>
                  <p className="font-semibold text-slate-800">
                    Bengali
                  </p>

                  <p className="text-slate-500">
                    Native
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-slate-800">
                    English
                  </p>

                  <p className="text-slate-500">
                    Reading, Writing & Speaking
                  </p>
                </div>

              </div>

            </Section>

            {/* INTERESTS */}

            <Section title="Interests">

              <p className="text-sm leading-7 text-slate-600">
                Technology exploration, documentaries, reading
                books and articles, traveling, and discovering
                new cultures.
              </p>

            </Section>

          </aside>

        </div>

        {/* FOOTER */}

        <footer className="border-t border-slate-200 px-7 py-5 text-center sm:px-12">

          <p className="text-xs text-slate-400">
            Biporshi Chakma · Web Developer
          </p>

        </footer>

      </article>

    </main>
  );
}
