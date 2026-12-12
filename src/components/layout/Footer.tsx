"use client";

import { ArrowUp } from "lucide-react";
import Container from "../ui/Container";
import TextReveal from "../animations/TextReveal";
import Magnetic from "../animations/Magnetic";

export default function Footer() {
  const toTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.8 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="overflow-hidden pb-10 pt-10">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 border-t border-neutral-200 pt-8 text-sm text-neutral-500 md:flex-row">
          <p>© 2026 Arihans Khot. All rights reserved.</p>

          <p>Designed & Developed with Next.js & Tailwind CSS</p>

          <Magnetic>
            <button
              onClick={toTop}
              aria-label="Back to top"
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-neutral-300 transition-colors duration-300 hover:border-black hover:bg-black hover:text-white"
            >
              <ArrowUp size={18} className="transition-transform duration-500 group-hover:-translate-y-0.5" />
            </button>
          </Magnetic>
        </div>

        <TextReveal
          text="ARIHANS KHOT"
          by="char"
          stagger={0.04}
          duration={1.2}
          className="mt-12 block select-none whitespace-nowrap text-center text-[12.5vw] font-black leading-[0.85] tracking-[-0.08em] text-neutral-900 xl:text-[165px]"
        />
      </Container>
    </footer>
  );
}
