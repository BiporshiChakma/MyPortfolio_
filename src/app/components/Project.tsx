
import { ArrowUpRight, Code2, ExternalLink,Sparkles } from "lucide-react";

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
    technologies: ["Web Development", "Frontend", "Backend"],
    link: "https://github.com/BiporshiChakma/VehicleRentalSystem",
  },
  {
    number: "02",
    title: "Boibazar",
    category: "Book Marketplace",
    description:
      "A web-based book marketplace project focused on making book discovery easier and providing users with a convenient book browsing experience.",
    technologies: ["Web Development", "Marketplace", "Frontend"],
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
           
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-purple-700 shadow-sm">
            <Sparkles size={14} />
           Projects
          </span>

            <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
           Featured{" "}
            <span className="text-purple-600">
             Projects
            </span>
          </h2>

         

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-purple-600" />

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-600">
            Here are some of the projects I've worked on.
            Explore my work, development skills, and passion
            for building useful web applications.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-200/40"
            >

              {/* Project Preview */}
              <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-purple-100 via-violet-100 to-indigo-200">

                {/* Background Decoration */}
                <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-purple-300/30 blur-2xl transition-transform duration-700 group-hover:scale-150" />

                <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-indigo-300/40 blur-2xl" />

                {/* Project Number */}
                <span className="absolute left-6 top-6 text-sm font-bold tracking-widest text-purple-700">
                  PROJECT {project.number}
                </span>

                {/* Category */}
                <span className="absolute right-6 top-6 rounded-full border border-white/70 bg-white/60 px-4 py-1.5 text-xs font-semibold text-purple-800 backdrop-blur-md">
                  {project.category}
                </span>

                {/* Icon */}
                <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-white/70 bg-white/60 shadow-lg backdrop-blur-md transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <Code2
                    size={55}
                    strokeWidth={1.5}
                    className="text-purple-700"
                  />
                </div>

                <span className="absolute bottom-5 right-6 text-6xl font-black text-purple-300/50">
                  {project.number}
                </span>
              </div>

              {/* Project Details */}
              <div className="p-7 md:p-8">

                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-purple-600">
                    {project.category}
                  </span>

                  <span className="text-sm font-semibold text-gray-400">
                    {project.number} / 02
                  </span>
                </div>

                <h3 className="mb-4 text-2xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-purple-700 md:text-3xl">
                  {project.title}
                </h3>

                <p className="mb-6 min-h-[84px] text-base leading-7 text-gray-600">
                  {project.description}
                </p>

                {/* Technology Tags */}
                <div className="mb-7 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md bg-purple-50 px-3 py-1.5 text-xs font-semibold text-purple-700"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Project Link */}
                <div className="border-t border-gray-100 pt-5">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-bold text-purple-700 transition-all duration-300 hover:gap-4 hover:text-purple-900"
                  >
                    View Project
                    <ArrowUpRight size={20} />
                  </a>
                </div>

              </div>
            </article>
          ))}
        </div>

        {/* GitHub Button */}
        <div className="mt-14 text-center">
          <a
            href="https://github.com/BiporshiChakma"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-lg border-2 border-purple-600 px-8 py-3.5 font-bold text-purple-700 transition-all duration-300 hover:bg-purple-600 hover:text-white hover:shadow-lg hover:shadow-purple-300/40"
          >
            Explore More Projects
            <ExternalLink size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}
