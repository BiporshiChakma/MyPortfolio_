
"use client";

import {
  GraduationCap,
  School,
  CalendarDays,
  BookOpen,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const educationData = [
  {
    year: "2018 — 2023",
    level: "UNDERGRADUATE",
    title: "Bachelor of Science",
    institution: "Port City International University",
    department: "Department of Computer Science & Engineering",
    description:
      "Developed analytical thinking, problem-solving abilities, and a strong foundation in mathematical concepts.",
    icon: GraduationCap,
    side: "left",
  },
  {
    year: "2017",
    level: "HIGHER SECONDARY",
    title: "Higher Secondary Certificate",
    institution:
      "Rangamati Govt. College",
    department: "Science Group",
    description:
      "Built a foundation in science and strengthened my interest in logical thinking and technology.",
    icon: School,
    side: "right",
  },
   {
    year: "2015",
    level: "Secondary School Certificate",
    title: "Secondary School Certificate",
    institution:
      "Singhinala High School",
    department: "Science Group",
    description:
      "Built a foundation in science and strengthened my interest in logical thinking and technology.",
    icon: School,
    side: "right",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#faf9ff] px-5 py-24 sm:px-8 lg:px-16"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-purple-200/30 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-indigo-200/30 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-20 text-center education-heading">

          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-purple-700 shadow-sm">
            <Sparkles size={14} />
            My Background
          </span>

          <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Education{" "}
            <span className="text-purple-600">
              Journey
            </span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500" />

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-gray-500 sm:text-base">
            Every step of my academic journey has shaped the
            way I think, solve problems, and approach new
            challenges. Here is where my learning journey began.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="relative">

          {/* Timeline Line */}
          <div className="absolute bottom-10 left-[15px] top-5 w-[2px] bg-gradient-to-b from-purple-500 via-indigo-400 to-purple-100 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-12 md:space-y-20">

            {educationData.map((item, index) => {
              const Icon = item.icon;
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={item.year}
                  className="timeline-item relative grid grid-cols-[32px_1fr] items-start gap-4 md:grid-cols-[1fr_64px_1fr] md:gap-0"
                  style={{
                    animationDelay: `${index * 250}ms`,
                  }}
                >

                  {/* Left Card */}
                  <div
                    className={`col-start-2 row-start-1 md:col-start-1 ${
                      isLeft
                        ? "md:pr-10"
                        : "md:invisible md:pr-10"
                    }`}
                  >
                    {isLeft && (
                      <EducationCard item={item} Icon={Icon} />
                    )}
                  </div>

                  {/* Timeline Node */}
                  <div className="absolute left-[15px] top-8 z-20 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-[3px] border-purple-500 bg-white shadow-[0_0_20px_rgba(147,51,234,0.25)] md:relative md:left-auto md:col-start-2 md:row-start-1 md:mx-auto md:mt-8 md:translate-x-0">
                    <span className="h-2 w-2 rounded-full bg-purple-600 animate-pulse" />
                  </div>

                  {/* Right Card */}
                  <div
                    className={`col-start-2 row-start-1 md:col-start-3 ${
                      !isLeft
                        ? "md:pl-10"
                        : "md:invisible md:pl-10"
                    }`}
                  >
                    {!isLeft && (
                      <EducationCard item={item} Icon={Icon} />
                    )}
                  </div>

                </div>
              );
            })}

          </div>
        </div>

        {/* Bottom Message */}
        <div className="mt-24 text-center">
          <div className="inline-flex flex-col items-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
              <BookOpen size={23} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              Learning Never Stops
            </h3>

            <p className="mt-2 max-w-md text-sm leading-7 text-gray-500">
              Beyond academic achievements, I believe in
              continuous learning, exploring new technologies,
              and improving my development skills.
            </p>
          </div>
        </div>

      </div>

      {/* Animations */}
      <style>{`
        @keyframes educationFadeUp {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes educationFadeDown {
          from {
            opacity: 0;
            transform: translateY(-25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .education-heading {
          animation: educationFadeDown 0.8s ease-out both;
        }

        .timeline-item {
          opacity: 0;
          animation: educationFadeUp 0.8s ease-out forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .education-heading,
          .timeline-item {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}

/* Education Card Component */

function EducationCard({
  item,
  Icon,
}: {
  item: (typeof educationData)[number];
  Icon: React.ElementType;
}) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-purple-100 bg-white p-6 shadow-[0_8px_35px_rgba(88,28,135,0.05)] transition-all duration-500 hover:-translate-y-2 hover:border-purple-300 hover:shadow-[0_20px_50px_rgba(88,28,135,0.12)] sm:p-8">

      {/* Hover Gradient */}
      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-purple-100/70 blur-3xl transition-all duration-500 group-hover:bg-purple-200" />

      {/* Card Content */}
      <div className="relative z-10">

        {/* Icon and Year */}
        <div className="mb-7 flex items-center justify-between gap-3">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-200 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
            <Icon size={27} strokeWidth={1.7} />
          </div>

          <span className="flex items-center gap-2 rounded-full border border-purple-100 bg-purple-50 px-3 py-2 text-xs font-bold text-purple-700">
            <CalendarDays size={13} />
            {item.year}
          </span>

        </div>

        {/* Level */}
        <span className="text-[10px] font-bold tracking-[2px] text-indigo-500">
          {item.level}
        </span>

        {/* Degree */}
        <h3 className="mt-2 text-xl font-bold leading-snug text-gray-900 transition-colors duration-300 group-hover:text-purple-700 sm:text-2xl">
          {item.title}
        </h3>

        {/* Institution */}
        <div className="mt-4 flex items-start gap-2">
          <BookOpen
            size={17}
            className="mt-1 shrink-0 text-purple-500"
          />
          <p className="text-sm font-medium leading-relaxed text-gray-600">
            {item.institution}
          </p>
        </div>

        {/* Description */}
        <p className="mt-5 text-sm leading-7 text-gray-500">
          {item.description}
        </p>

        {/* Department */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">

          <span className="rounded-lg border border-purple-100 bg-purple-50 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-purple-700">
            {item.department}
          </span>

          <ArrowUpRight
            size={19}
            className="text-gray-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-600"
          />

        </div>

      </div>
    </div>
  );
}
