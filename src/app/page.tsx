import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import Preloader from "@/src/components/animations/Preloader";
import Hero from "@/src/components/sections/Hero";
import SkillsMarquee from "@/src/components/sections/SkillsMarquee";
import Projects from "@/src/components/sections/Projects";
import About from "@/src/components/sections/About";
import Toolkit from "@/src/components/sections/Toolkit";
import Experience from "@/src/components/sections/Experience";
import Achievements from "@/src/components/sections/Achievements";
import Contact from "@/src/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />

      <main id="main">
        <Hero />
        <SkillsMarquee />
        <Projects />
        <About />
        <Toolkit />
        <Experience />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
