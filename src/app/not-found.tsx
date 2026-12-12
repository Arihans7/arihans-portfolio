import type { Metadata } from "next";
import TextReveal from "@/src/components/animations/TextReveal";
import FadeUp from "@/src/components/animations/FadeUp";
import Magnetic from "@/src/components/animations/Magnetic";
import Button from "@/src/components/ui/Button";
import PillLink from "@/src/components/ui/PillLink";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 animate-blob rounded-full bg-neutral-300/60 blur-[120px]" />
      </div>

      <FadeUp y={16}>
        <p className="text-xs uppercase tracking-[0.4em] text-neutral-500">Error 404</p>
      </FadeUp>

      <TextReveal
        as="h1"
        text="404"
        by="char"
        start
        delay={0.1}
        stagger={0.08}
        duration={1.1}
        className="text-outline mt-6 text-[38vw] font-black leading-[0.85] tracking-[-0.08em] text-neutral-900 md:text-[260px]"
      />

      <FadeUp delay={0.4}>
        <h2 className="mt-8 text-3xl font-bold tracking-[-0.03em] md:text-4xl">
          This page wandered off.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-lg leading-8 text-neutral-600">
          The link may be broken or the page may have moved. Let&apos;s get you back to the good stuff.
        </p>
      </FadeUp>

      <FadeUp delay={0.55}>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Magnetic>
            <Button href="/">Back to Home</Button>
          </Magnetic>
          <Magnetic>
            <PillLink href="/#projects">View Projects</PillLink>
          </Magnetic>
        </div>
      </FadeUp>
    </main>
  );
}
