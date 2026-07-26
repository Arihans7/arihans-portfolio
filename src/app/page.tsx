import Navbar from "@/src/components/layout/Navbar";
import Hero from "@/src/components/sections/Hero";
import Projects from "@/src/components/sections/Projects";
import About from "@/src/components/sections/About";
import Contact from "@/src/components/sections/Contact";
import Footer from "@/src/components/layout/Footer";
import Toolkit from "../components/sections/Toolkit";
import Experience from "../components/sections/Experience";

export default function Home() {
  return (
    <>
      <Navbar />

<main>
  <Hero />

  <Projects />

  <About />
<Toolkit />

<Experience />

  <Contact />
</main>

<Footer />
    </>
  );
}