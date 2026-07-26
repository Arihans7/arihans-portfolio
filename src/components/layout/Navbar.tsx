"use client";

import { useEffect, useState } from "react";
import Container from "../ui/Container";

const links = [
  { name: "Home", href: "#" },
  { name: "Projects", href: "#projects" },
  { name: "About", href: "#about" },
    { name: "Toolkit", href: "#toolkit" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = links.map((link) =>
        link.href === "#"
          ? document.documentElement
          : document.querySelector(link.href)
      );

      let current = "Home";

      sections.forEach((section, index) => {
        if (!section) return;

        const top =
          section === document.documentElement
            ? 0
            : (section as HTMLElement).offsetTop - 120;

        if (window.scrollY >= top) {
          current = links[index].name;
        }
      });

      setActive(current);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <Container>
        <div
          className={`mt-6 flex h-20 items-center justify-between rounded-full transition-all duration-300 ${
            scrolled
              ? "bg-white/80 px-8 shadow-lg backdrop-blur-xl"
              : "bg-transparent px-2"
          }`}
        >
          {/* Logo */}
          <a
            href="#"
            className="text-4xl font-black tracking-[-0.08em]"
          >
            AK.
          </a>

          {/* Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {links.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`relative text-[15px] font-medium transition-all duration-300 ${
                  active === item.name
                    ? "text-black"
                    : "text-neutral-500 hover:text-black"
                }`}
              >
                {item.name}

                {active === item.name && (
                  <span className="absolute -bottom-2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-black" />
                )}
              </a>
            ))}
          </nav>

          {/* Resume */}
        <a
  href="/resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex h-12 items-center justify-center rounded-full bg-black px-7 text-sm font-semibold text-white no-underline transition-all duration-300 hover:-translate-y-1 hover:bg-neutral-800 hover:text-white hover:shadow-xl"
>
  <span className="text-white">Resume</span>
</a>
        </div>
      </Container>
    </header>
  );
}