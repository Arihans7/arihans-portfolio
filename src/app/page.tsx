import Navbar from "@/src/components/layout/Navbar";

import Hero from "@/src/components/sections/Hero";
import About from "@/src/components/sections/About";
import Projects from "@/src/components/sections/Projects";
import Experience from "@/src/components/sections/Experience";
import Skills from "@/src/components/sections/Skills";
import Contact from "@/src/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>

        <Hero />

        <About />

        <Projects />

        <Experience />

        <Skills />

        <Contact />

      </main>
    </>
  );
}