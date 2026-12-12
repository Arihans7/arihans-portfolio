"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import Container from "../ui/Container";
import Magnetic from "../animations/Magnetic";
import { useIntro } from "../animations/IntroProvider";
import { EASE, EASE_IN_OUT } from "@/src/lib/motion";

const links = [
  { name: "Home", href: "#top" },
  { name: "Projects", href: "#projects" },
  { name: "About", href: "#about" },
  { name: "Toolkit", href: "#toolkit" },
  { name: "Experience", href: "#experience" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { done } = useIntro();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("Home");
  const [hovered, setHovered] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Hide on scroll down, reveal on scroll up.
  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 20);
    setHidden(latest > prev && latest > 400);
  });

  useEffect(() => {
    const handleScroll = () => {
      let current = "Home";
      links.forEach((link) => {
        if (link.href === "#top") return;
        const section = document.querySelector<HTMLElement>(link.href);
        if (section && window.scrollY >= section.offsetTop - 160) {
          current = link.name;
        }
      });
      setActive(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [menuOpen]);

  const pill = hovered ?? active;

  return (
    <>
      <motion.header
        className="fixed left-0 right-0 top-0 z-50"
        initial={{ y: -120, opacity: 0 }}
        animate={
          done
            ? { y: hidden && !menuOpen ? -120 : 0, opacity: 1 }
            : { y: -120, opacity: 0 }
        }
        transition={{ duration: 0.8, ease: EASE, delay: done && !scrolled ? 0.9 : 0 }}
      >
        <Container>
          <div
            className={`mt-6 flex h-20 items-center justify-between rounded-full transition-all duration-500 ${
              scrolled && !menuOpen
                ? "border border-white/60 bg-white/70 px-8 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] backdrop-blur-xl"
                : "border border-transparent bg-transparent px-2"
            }`}
          >
            <Magnetic strength={0.3}>
              <a
                href="#top"
                className={`group flex text-4xl font-black tracking-[-0.08em] transition-colors duration-500 ${
                  menuOpen ? "text-white" : ""
                }`}
              >
                <span className="inline-block transition-transform duration-500 group-hover:-rotate-12">
                  A
                </span>
                <span className="inline-block transition-transform duration-500 group-hover:rotate-12">
                  K
                </span>
                <span className="inline-block transition-transform duration-500 group-hover:translate-x-1 group-hover:scale-150">
                  .
                </span>
              </a>
            </Magnetic>

            <nav
              className="hidden items-center gap-1 md:flex"
              onMouseLeave={() => setHovered(null)}
            >
              {links.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onMouseEnter={() => setHovered(item.name)}
                  className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors duration-300 ${
                    pill === item.name ? "text-white" : "text-neutral-500"
                  }`}
                >
                  {pill === item.name && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-black"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative">{item.name}</span>
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Magnetic strength={0.25} className="hidden sm:inline-block">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full bg-black px-7 text-sm font-semibold text-white"
                >
                  <span className="absolute inset-0 translate-y-full rounded-full bg-neutral-700 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
                  <span className="relative block h-5 overflow-hidden">
                    <span className="block transition-transform duration-500 group-hover:-translate-y-5">
                      Resume
                    </span>
                    <span className="block transition-transform duration-500 group-hover:-translate-y-5">
                      Resume
                    </span>
                  </span>
                </a>
              </Magnetic>

              <button
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((v) => !v)}
                className={`relative flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-500 md:hidden ${
                  menuOpen ? "bg-white" : "bg-black"
                }`}
              >
                <motion.span
                  className={`absolute h-[2px] w-5 ${menuOpen ? "bg-black" : "bg-white"}`}
                  animate={menuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
                />
                <motion.span
                  className={`absolute h-[2px] w-5 ${menuOpen ? "bg-black" : "bg-white"}`}
                  animate={menuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
                />
              </button>
            </div>
          </div>
        </Container>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-end bg-[#0b0b0b] px-6 pb-12 text-white md:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 48px) 56px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 48px) 56px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 48px) 56px)" }}
            transition={{ duration: 0.8, ease: EASE_IN_OUT }}
          >
            <nav className="flex flex-col gap-2">
              {links.map((item, i) => (
                <div key={item.name} className="overflow-hidden">
                  <motion.a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline gap-4 text-5xl font-black tracking-[-0.05em]"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.25 + i * 0.06 }}
                  >
                    <span className="text-sm font-medium tracking-normal text-neutral-500">
                      0{i + 1}
                    </span>
                    {item.name}
                  </motion.a>
                </div>
              ))}
            </nav>
            <motion.a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-12 inline-flex h-14 items-center justify-center rounded-full bg-white font-semibold text-black"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              Download Resume
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
