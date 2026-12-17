
import {
  ArrowUpRight,
  Code2,
   UserRound,
  
  BriefcaseBusiness,
  Sparkles,
} from "lucide-react";

 
// =====================================
// SKILL GROUPS
// =====================================

const skillGroups = [
  {
    title: "Frontend",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "Prisma",
      "MongoDB",
      "PostgreSQL",
    ],
  },
  {
    title: "Tools & Others",
    skills: [
      "Git",
      "GitHub",
      "SEO",
      "Responsive Design",
    ],
  },
];

// =====================================
// TECHNOLOGY ICONS
// =====================================

const skillIcons: Record<string, { slug: string; color: string }> = {
  HTML: { slug: "html5", color: "E34F26" },
  JavaScript: { slug: "javascript", color: "F7DF1E" },
  React: { slug: "react", color: "61DAFB" },
  "Next.js": { slug: "nextdotjs", color: "FFFFFF" },
  "Tailwind CSS": { slug: "tailwindcss", color: "06B6D4" },

  "Node.js": { slug: "nodedotjs", color: "5FA04E" },
  "Express.js": { slug: "express", color: "FFFFFF" },
  Prisma: { slug: "prisma", color: "FFFFFF" },
  MongoDB: { slug: "mongodb", color: "47A248" },
  PostgreSQL: { slug: "postgresql", color: "4169E1" },

  Git: { slug: "git", color: "F05032" },
  GitHub: { slug: "github", color: "FFFFFF" },
  SEO: { slug: "google", color: "4285F4" },
 postman: { slug: "postman", color: "FF6C37" }

};

// =====================================
// ABOUT COMPONENT
// =====================================

export default function About() {
  const categoryColors = [
    "text-lime-400",
    "text-amber-400",
    "text-lime-400",
  ];

  return (
    <section
      id="about"
      className="bg-[#f5f3ff] px-5 py-24 sm:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* SECTION HEADER */}

        <div className="mb-5">

          <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest text-purple-700">
            <span className="h-2 w-2 rounded-full bg-purple-600" />
            About Me
          </span>

          <h2 className="mt-6 text-4xl font-semibold tracking-tight text-gray-950 sm:text-5xl md:text-6xl">
            Beyond the{" "}
            <span className="text-purple-600">Code.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
            A little introduction to who I am, what I do, and the
            technologies I use to turn ideas into reality.
          </p>

        </div>

        {/* BENTO GRID */}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">

          {/* =================================
              INTRODUCTION CARD
          ================================= */}

          <div className="rounded-3xl bg-white px-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl md:col-span-2 md:row-span-2 lg:p-9">


            <span className="text-xs font-bold uppercase tracking-widest text-purple-600 pl-3">
              Who I Am
            </span>

       


<div className="flex flex-col items-center justify-between gap-8 md:flex-row md:gap-10">

  {/* PROFILE PHOTO */}
  <div
    className="h-48 w-48  shrink-0 rounded-3xl border-4 border-white bg-cover bg-center shadow-lg shadow-purple-200/60 sm:h-56 sm:w-56 lg:h-60 lg:w-60"
    style={{
      backgroundImage: "url('/portriat.png')",
    }}
  />

  {/* TITLE */}
  <h3 className="w-full  text-center text-2xl font-semibold leading-tight tracking-tight text-gray-950 sm:text-2xl md:w-[60%] md:text-left lg:text-3xl">
    An Aspiring Full-Stack Developer passionate about building{" "}
    <span className="text-purple-600">
      digital experiences.
    </span>
  </h3>

</div>


            <div className="mt-6 space-y-4 text-sm leading-7 text-gray-600 sm:text-base justify">


              <p className="text-justify">
                I work with technologies like React, Next.js,
                JavaScript, Node.js, Express.js, Prisma, MongoDB,
                and PostgreSQL. I'm continuously learning and
                improving my development skills.
              </p>

              <p>
                I'm open to opportunities where I can contribute,
                collaborate, and grow as a developer.
              </p>

            </div>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-purple-600 px-6 py-3.5 text-sm font-bold text-white transition duration-300 hover:bg-purple-700 hover:shadow-lg hover:shadow-purple-200"
            >
              Let's Talk
              <ArrowUpRight size={18} />
            </a>

          </div>





          {/* =================================
              DEVELOPER MINDSET CARD
          ================================= */}

          <div className="group relative overflow-hidden rounded-3xl bg-gray-950 p-7 text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl lg:col-span-2">

            <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-purple-600/30 blur-3xl transition duration-500 group-hover:bg-purple-500/40" />

            <div className="relative">

              <span className="text-xs font-bold uppercase tracking-widest text-purple-300">
                Developer Mindset
              </span>

              <h3 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                Turning ideas into
                <span className="text-purple-400">
                  {" "}digital reality.
                </span>
              </h3>

              <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
                Focused on clean code, continuous learning,
                problem-solving, and creating meaningful web experiences.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                {[
                  "Creative Thinking",
                  "Clean Code",
                  "Problem Solving",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-gray-200 transition hover:border-purple-400/50 hover:bg-purple-500/10"
                  >
                    {item}
                  </span>
                ))}

              </div>

            </div>
          </div>

          {/* =================================
              SOCIAL CARD
          ================================= */}

          <div className="rounded-3xl bg-purple-600 p-7 text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">

            <span className="text-xs font-bold uppercase tracking-widest text-purple-200">
              Let's Connect
            </span>

            <h3 className="mt-5 text-2xl font-extrabold">
              Find me on the internet.
            </h3>

            <div className="mt-7 space-y-4">

              {/* GITHUB */}

              <a
                href="https://github.com/BiporshiChakma"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-b border-white/20 pb-3 text-sm font-semibold transition hover:text-purple-200"
              >
                <span className="flex items-center gap-2">
                  <Code2 size={18} />
                  GitHub
                </span>

                <ArrowUpRight size={18} />
              </a>

              {/* LINKEDIN */}

              <a
                href="https://www.linkedin.com/in/biporshi-chakma/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-b border-white/20 pb-3 text-sm font-semibold transition hover:text-purple-200"
              >
                <span className="flex items-center gap-2">
                  <BriefcaseBusiness size={18} />
                  LinkedIn
                </span>

                <ArrowUpRight size={18} />
              </a>

            </div>
          </div>

          {/* =================================
              SKILLS & TECHNOLOGIES
          ================================= */}

          <div className=" rounded-3xl bg-[#07080c] p-6 shadow-xl transition duration-300 hover:shadow-2xl md:col-span-2 lg:col-span-4 sm:p-8">

            {/* SKILLS HEADER */}

            <div className="mb-8">

              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-purple-400">
                <Code2 size={15} />
                My Technical Stack
              </span>

              <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                Skills & Technologies
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                Tools and technologies I use to build modern web applications.
              </p>

            </div>

            {/* SKILL CATEGORY CARDS */}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

              {skillGroups.map((group, index) => (

                <div
                  key={group.title}
                  className="rounded-2xl border border-white/10 bg-[#0b0c12] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/30 hover:shadow-[0_10px_35px_rgba(132,204,22,0.06)]"
                >

                  {/* CATEGORY TITLE */}

                  <div className="mb-6 flex items-center justify-between gap-3">

                    <h4
                      className={`text-lg font-bold ${
                        categoryColors[index % categoryColors.length]
                      }`}
                    >
                      {group.title}
                    </h4>

                    <span className="flex h-7 min-w-7 items-center justify-center rounded-full border border-purple-400/20 bg-purple-400/10 px-2 text-xs font-semibold text-purple-400">
                      {group.skills.length}
                    </span>

                  </div>

                  {/* TECHNOLOGY ICON GRID */}

                  <div className="grid grid-cols-3 gap-x-3 gap-y-5">

                    {group.skills.map((skill) => {

                      const icon = skillIcons[skill];

                      return (
                        <div
                          key={skill}
                          className="group flex flex-col items-center text-center"
                        >

                          {/* ICON BOX */}

                          <div className="flex h-[76px] w-full max-w-[90px] items-center justify-center rounded-xl border border-white/10 bg-[#050609] p-4 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-purple-400/40 group-hover:bg-[#11151b] group-hover:shadow-[0_0_20px_rgba(132,204,22,0.10)]">

                            {icon ? (
                              <img
                                src={`https://cdn.simpleicons.org/${icon.slug}/${icon.color}`}
                                alt={`${skill} icon`}
                                loading="lazy"
                                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                              />
                            ) : (
                              <Code2
                                size={30}
                                className="text-gray-400"
                              />
                            )}

                          </div>

                          {/* SKILL NAME */}

                          <span className="mt-2.5 text-[11px] font-medium text-gray-400 transition-colors duration-300 group-hover:text-white sm:text-xs">
                            {skill}
                          </span>

                        </div>
                      );
                    })}

                  </div>

                </div>
              ))}

            </div>

            {/* BOTTOM NOTE */}

            <div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-5 text-xs text-gray-500">
              <Sparkles size={14} className="text-purple-400" />
              Always learning, building, and exploring new technologies.
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

