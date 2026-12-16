"use client";

import { useEffect, useState } from "react";


import Hero from "./components/Hero";
import About from "./components/About";

import Project from "./components/Project";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SocialSidebar from "./components/SocialSidebar";
import Navbar from "./components/Navbar";
import Education from "./components/Education";

export default function Home() {
  const [showSocial, setShowSocial] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById("home");

      if (hero) {
        const heroBottom = hero.getBoundingClientRect().bottom;
        setShowSocial(heroBottom > 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      
    <Navbar/>
      {showSocial && <SocialSidebar />}

      <main>
        <Hero />
        <About />
       <Education/>
        <Project />
        <Contact />
      </main>

      <Footer />
    </>
  );
}