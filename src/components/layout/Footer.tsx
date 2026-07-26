import Container from "../ui/Container";
import FadeUp from "../animations/FadeUp";
export default function Footer() {
  return (
    <FadeUp>
    <footer className="pb-10">
      <Container>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-neutral-200 pt-8 text-sm text-neutral-500 md:flex-row">

          <p>
            © 2026 Arihans Khot. All rights reserved.
          </p>

          <p>
            Designed & Developed with Next.js & Tailwind CSS
          </p>

        </div>

      </Container>
    </footer>
    </FadeUp>
  );
}