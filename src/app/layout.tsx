import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/src/components/animations/SmoothScroll";
import ScrollProgress from "@/src/components/layout/ScrollProgress";
const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arihans Khot",
  description: "Portfolio of Arihans Khot",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={geist.className}>
        <ScrollProgress />
  <SmoothScroll />
  {children}
</body>
    </html>
  );
}