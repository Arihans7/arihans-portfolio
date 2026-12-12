import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import SmoothScroll from "@/src/components/animations/SmoothScroll";
import ScrollProgress from "@/src/components/layout/ScrollProgress";
import Providers from "@/src/components/animations/Providers";
import Cursor from "@/src/components/animations/Cursor";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/src/lib/site";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: SITE_NAME, url: "https://github.com/Arihans7" }],
  keywords: [
    "Arihans Khot",
    "Full Stack Developer",
    "AI Engineer",
    "Software Engineer",
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={geist.className}>
        <a
          href="#main"
          className="sr-only fixed left-4 top-4 z-[10001] rounded-full bg-black px-5 py-3 text-sm font-semibold text-white focus:not-sr-only"
        >
          Skip to content
        </a>
        <Providers>
          <ScrollProgress />
          <SmoothScroll />
          <Cursor />
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
