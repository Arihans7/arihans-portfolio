"use client";

import Container from "../ui/Container";

const links = [
  "About",
  "Projects",
  "Experience",
  "Skills",
  "Contact",
];

export default function Navbar() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full">
      <Container>
        <nav className="mt-6 flex items-center justify-between rounded-full border border-neutral-200 bg-white/80 px-8 py-4 backdrop-blur-md">
          <h1 className="text-xl font-bold tracking-tight">
            AK
          </h1>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((item) => (
              <li
                key={item}
                className="cursor-pointer text-sm text-neutral-600 transition hover:text-black"
              >
                {item}
              </li>
            ))}
          </ul>

          <button className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white transition hover:scale-105">
            Resume
          </button>
        </nav>
      </Container>
    </header>
  );
}