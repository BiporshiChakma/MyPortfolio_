


import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Sparkles,
  GitBranch,
} from "lucide-react";

interface Project {
  number: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  link: string;
}

const projects: Project[] = [
  {
    number: "01",
    title: "Vehicle Rental System",
    category: "Web Application",
    description:
      "A web application designed to simplify vehicle rental management and booking, providing a convenient way to organize and manage rental services.",
    technologies: [
      "React.js",
      "Next.js",
      "Prisma",
      "Tailwind CSS",
    ],
    link: "https://github.com/BiporshiChakma/VehicleRentalSystem",
  },
  {
    number: "02",
    title: "Boibazar",
    category: "Book Marketplace",
    description:
      "A web-based book marketplace project focused on making book discovery easier and providing users with a convenient book browsing experience.",
    technologies: [
      "React.js",
      "Next.js",
      "Prisma",
      "Tailwind CSS",
    ],
    link: "https://github.com/BiporshiChakma/Boibazar",
  },
];

export default function Projects() {
  return (
    <section
      id="project"
      className="bg-[#f0f3f9] px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-16 text-center">

          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-purple-700 shadow-sm">
            <Sparkles size={14} />
            My Portfolio
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Featured{" "}
            <span className="text-purple-600">
              Projects
            </span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-purple-600" />

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
            A selection of projects showcasing my development
            skills, creativity, and passion for building
            meaningful digital experiences.
          </p>

        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2">

          {projects.map((project) => (
            <article
              key={project.number}
              className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-900/10"
            >

              {/* Project Preview */}
              <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-[#21133f] via-[#35205f] to-[#50318a]">

                {/* Background Effects */}
                <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-purple-500/20 blur-3xl transition-all duration-700 group-hover:scale-150" />

                <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-indigo-400/20 blur-3xl transition-all duration-700 group-hover:scale-125" />

                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:35px_35px]" />

                {/* Project Number */}
                <div className="absolute left-6 top-6 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-purple-400" />

                  <span className="text-xs font-bold uppercase tracking-[2px] text-purple-200">
                    Project {project.number}
                  </span>
                </div>

                {/* Category */}
                <span className="absolute right-6 top-6 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-medium text-purple-100 backdrop-blur-md">
                  {project.category}
                </span>

                {/* Center Icon */}
                <div className="relative flex h-28 w-28 items-center justify-center rounded-[2rem] border border-white/20 bg-white/10 shadow-2xl shadow-black/20 backdrop-blur-xl transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">

                  <Code2
                    size={52}
                    strokeWidth={1.3}
                    className="text-purple-100"
                  />

                  <div className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-purple-500 shadow-lg">
                    <Sparkles
                      size={17}
                      className="text-white"
                    />
                  </div>

                </div>

                {/* Background Number */}
                <span className="absolute bottom-3 right-6 text-7xl font-black text-white/[0.06]">
                  {project.number}
                </span>

                <span className="absolute bottom-6 left-6 text-xs font-medium tracking-widest text-purple-200/70">
                  DESIGN · DEVELOP · BUILD
                </span>

              </div>

              {/* Project Details */}
              <div className="p-7 md:p-8">

                {/* Category and Number */}
                <div className="mb-4 flex items-center justify-between">

                  <span className="rounded-md bg-purple-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-purple-700">
                    {project.category}
                  </span>

                  <span className="text-xs font-semibold text-gray-400">
                    {project.number} / 02
                  </span>

                </div>

                {/* Project Title */}
                <h3 className="mb-3 text-2xl font-bold tracking-tight text-gray-900 transition-colors duration-300 group-hover:text-purple-700 md:text-3xl">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="mb-7 min-h-[84px] text-sm leading-7 text-gray-600 md:text-base">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mb-8">

                  <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">
                    Technologies
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-600 transition-all duration-300 group-hover:border-purple-200 group-hover:bg-purple-50 group-hover:text-purple-700"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                </div>

                {/* Project Footer */}
                <div className="flex items-center justify-between border-t border-gray-100 pt-5">

                  {/* Source Code Link */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-purple-700 transition-all duration-300 hover:gap-3 hover:text-purple-900"
                  >
                    <GitBranch size={18} />
                    View Source Code
                  </a>

                  {/* Arrow Button */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-700 transition-all duration-300 hover:bg-purple-600 hover:text-white"
                  >
                    <ArrowUpRight size={20} />
                  </a>

                </div>

              </div>
            </article>
          ))}

        </div>

        {/* GitHub CTA */}
        <div className="mt-14 flex justify-center">

          <a
            href="https://github.com/BiporshiChakma"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-xl border border-purple-600 bg-purple-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-purple-900/15 transition-all duration-300 hover:-translate-y-1 hover:bg-purple-700 hover:shadow-xl"
          >

            <GitBranch size={19} />

            Explore More Projects

            <ExternalLink
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />

          </a>

        </div>

      </div>
    </section>
  );
}
