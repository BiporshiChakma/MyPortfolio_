

// "use client";

// import { useEffect, useState } from "react";
// import { ArrowUpRight, Download } from "lucide-react";

// const roles = [
//   "Web Developer",
//   "Frontend Developer",
//   "Backend Developer",
//   "Full Stack Developer",
// ];

// export default function Hero() {
//   const [roleIndex, setRoleIndex] = useState(0);
//   const [text, setText] = useState("");
//   const [deleting, setDeleting] = useState(false);

//   useEffect(() => {
//     const currentRole = roles[roleIndex];

//     const timer = setTimeout(() => {
//       if (!deleting) {
//         const nextText = currentRole.substring(0, text.length + 1);
//         setText(nextText);

//         if (nextText === currentRole) {
//           setDeleting(true);
//         }
//       } else {
//         const nextText = currentRole.substring(0, text.length - 1);
//         setText(nextText);

//         if (nextText === "") {
//           setDeleting(false);
//           setRoleIndex((prev) => (prev + 1) % roles.length);
//         }
//       }
//     }, deleting ? 50 : text.length === currentRole.length ? 1200 : 100);

//     return () => clearTimeout(timer);
//   }, [text, deleting, roleIndex]);

//   return (
//     <section
//       id="home"
//       className="flex min-h-screen items-center justify-center bg-[#f0f3f9] px-6 pt-[72px] text-center"
//     >
//       <div className="mx-auto max-w-4xl">

//         <p className="mb-6 font-sans text-sm font-semibold uppercase tracking-[0.25em] text-purple-600 sm:text-base">
//           Hello, Welcome to my Portfolio
//         </p>

//         <h1 className="text-6xl! font-semibold leading-tight tracking-[-0.04em] text-gray-950 sm:text-5xl md:text-6xl lg:text-7xl">
//           I'm <span className="text-purple-600">Biporshi Chakma</span>
//         </h1>

//         <h2 className="mt-7 min-h-[42px] font-[Poppins] text-xl font-semibold tracking-tight text-gray-700 sm:text-2xl md:text-3xl">
//           {text}
//           <span className="ml-1 animate-pulse font-normal text-purple-600">
//             |
//           </span>
//         </h2>

//         <p className="mx-auto mt-7 max-w-3xl font-sans text-base font-normal leading-8 tracking-[0.01em] text-gray-600 sm:text-[20px] md:text-md">
//          An Aspiring Full-Stack Developer focused on building and managing modern Websites and Web Applications that deliver seamless user experiences and contribute to overall product success.
//         </p>

//         <div className="mt-10 flex flex-wrap justify-center gap-5">

//           <a
//             href="/resume.pdf"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-8 py-3.5 font-sans text-base font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-purple-700 hover:shadow-lg"
//           >
//             Resume
//             <Download size={18} />
//           </a>

//           <a
//             href="#contact"
//             className="inline-flex items-center gap-2 rounded-lg border-2 border-purple-600 px-8 py-3.5 font-sans text-base font-semibold text-purple-700 transition-all duration-300 hover:-translate-y-1 hover:bg-purple-600 hover:text-white"
//           >
//             Contact Me
//             <ArrowUpRight size={19} />
//           </a>

//         </div>

//       </div>
//     </section>
//   );
// }





"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Download,
  Code2,
  Braces,
  Terminal,
  Layers,
  Sparkles,
} from "lucide-react";

const roles = [
  "Web Developer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const timer = setTimeout(
      () => {
        if (!deleting) {
          const nextText = currentRole.substring(0, text.length + 1);
          setText(nextText);

          if (nextText === currentRole) setDeleting(true);
        } else {
          const nextText = currentRole.substring(0, text.length - 1);
          setText(nextText);

          if (nextText === "") {
            setDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      deleting ? 45 : text.length === currentRole.length ? 1300 : 90
    );

    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#f0f3f9] px-6 pb-16 pt-28 sm:px-10 lg:px-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-purple-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-10">

        {/* Left Content */}
        <div className="relative z-10 text-center lg:text-left">

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-4 py-2 shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-purple-600" />
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-purple-700 sm:text-sm">
              Hello, Welcome to my Portfolio
            </p>
          </div>

          <h1 className="text-5xl! font-semibold leading-[1.15] tracking-[-0.04em] text-gray-950 sm:text-6xl lg:text-7xl">
            I'm{" "}
            <span className="text-purple-600">
              Biporshi Chakma
            </span>
          </h1>

          <div className="mt-7 flex min-h-12 items-center justify-center lg:justify-start">
            <h2 className="font-[Poppins] text-xl font-semibold tracking-tight text-gray-700 sm:text-2xl md:text-3xl">
              {text}
              <span className="ml-1 animate-pulse font-normal text-purple-600">
                |
              </span>
            </h2>
          </div>

          <p className="mx-auto mt-7 max-w-2xl font-sans text-base font-normal leading-8 tracking-[0.01em] text-gray-600 sm:text-lg lg:mx-0">
            An Aspiring Full-Stack Developer focused on building and managing
            modern Websites and Web Applications that deliver seamless user
            experiences and contribute to overall product success.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-xl bg-purple-600 px-7 py-4 font-sans text-base font-semibold text-white shadow-lg shadow-purple-600/20 transition duration-300 hover:-translate-y-1 hover:bg-purple-700 hover:shadow-xl"
            >
              Resume
              <Download size={18} className="transition group-hover:translate-y-1" />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-xl border border-purple-200 bg-white px-7 py-4 font-sans text-base font-semibold text-purple-700 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-purple-600 hover:bg-purple-50"
            >
              Contact Me
              <ArrowUpRight
                size={19}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>

        {/* Right Developer Visual */}
        <div className="relative mx-auto flex w-full max-w-[510px] items-center justify-center">

          {/* Decorative circles */}
          <div className="absolute h-[340px] w-[340px] rounded-full border border-purple-200 sm:h-[420px] sm:w-[420px]" />
          <div className="absolute h-[280px] w-[280px] rounded-full border border-dashed border-purple-300 sm:h-[350px] sm:w-[350px]" />

          {/* Main Card */}
          <div className="relative z-10 w-full max-w-[390px] rotate-[-2deg] rounded-3xl border border-white/80 bg-white/90 p-5 shadow-[0_25px_80px_rgba(80,50,130,0.15)] backdrop-blur-xl transition duration-500 hover:rotate-0 sm:p-7">

            {/* Card Header */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
                <Terminal size={15} />
                developer.tsx
              </div>
            </div>

            {/* Code Content */}
            <div className="space-y-5 py-7 font-mono text-sm">
              <div>
                <p className="mb-2 text-purple-500">// About me</p>
                <p className="text-gray-500">
                  <span className="text-pink-500">const</span>{" "}
                  <span className="text-purple-700">developer</span> = {"{"}
                </p>
                <div className="space-y-2 pl-5">
                  <p className="text-gray-600">
                    name: <span className="text-green-600">"Biporshi Chakma"</span>,
                  </p>
                  <p className="text-gray-600">
                    role: <span className="text-green-600">"Full-Stack Developer"</span>,
                  </p>
                  <p className="text-gray-600">
                    passion: <span className="text-green-600">"Building Web Apps"</span>,
                  </p>
                  <p className="text-gray-600">
                    status: <span className="text-green-600">"Always Learning"</span>
                  </p>
                </div>
                <p className="text-gray-500">{"};"}</p>
              </div>

              <div className="rounded-xl bg-purple-50 p-4">
                <p className="mb-2 text-xs text-purple-500">
                  // Current focus
                </p>
                <p className="font-semibold text-purple-700">
                  Turning ideas into reality.
                  <span className="ml-1 animate-pulse">_</span>
                </p>
              </div>
            </div>

            {/* Bottom Tags */}
            <div className="flex flex-wrap gap-2 border-t border-gray-100 pt-5">
              {["React", "Next.js", "Node.js", "TypeScript"].map((item) => (
                <span
                  key={item}
                  className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-600"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Floating Icon Cards */}
          <div className="absolute -left-1 top-12 z-20 rounded-2xl border border-white bg-white p-4 text-purple-600 shadow-lg shadow-purple-900/10 sm:-left-5">
            <Code2 size={27} />
          </div>

          <div className="absolute -right-1 top-20 z-20 rounded-2xl border border-white bg-white p-4 text-purple-600 shadow-lg shadow-purple-900/10 sm:-right-5">
            <Braces size={27} />
          </div>

          <div className="absolute -bottom-2 left-8 z-20 rounded-2xl border border-white bg-white p-4 text-purple-600 shadow-lg shadow-purple-900/10 sm:left-3">
            <Layers size={27} />
          </div>

          <div className="absolute -bottom-4 right-8 z-20 rounded-2xl border border-white bg-white p-4 text-purple-600 shadow-lg shadow-purple-900/10 sm:right-3">
            <Sparkles size={27} />
          </div>
        </div>
      </div>
    </section>
  );
}
