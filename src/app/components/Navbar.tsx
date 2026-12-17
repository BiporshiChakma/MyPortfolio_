"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
   { name: "Education", href: "#education" },
  { name: "Project", href: "#project" },
  { name: "Contact", href: "#contact" },
  { name: "Resume", href: "/resume" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full bg-white shadow-md">
      <div className="flex h-[72px] items-center justify-between px-4 md:px-8">
        <a href="#home" className="flex items-center gap-3">
          {/* <div className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-100 text-lg font-bold text-purple-700">
            BC
          </div> */}
        <div
  className="mb-8 mt-6 flex h-13 w-13 items-center justify-center overflow-hidden rounded-3xl border-2 border-purple-300 bg-cover bg-center shadow-md"
  style={{
    backgroundImage: "url('/myphoto.png')",
  }}
>
</div>
          <h2 className="text-lg font-bold md:text-xl">
            Biporshi Chakma
          </h2>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navigation.map((item, index) => (
            <a
              key={item.name}
              href={item.href}
              className={`border-b-2 pb-2 text-lg transition hover:border-purple-600 hover:text-purple-600 ${
                index === 0
                  ? "border-purple-600"
                  : "border-transparent"
              }`}
            >
              {item.name}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-4 border-t bg-white px-6 py-5 md:hidden">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-lg transition hover:text-purple-600"
            >
              {item.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}