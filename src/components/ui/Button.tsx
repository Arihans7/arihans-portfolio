import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface Props {
  href: string;
  children: React.ReactNode;
}

export default function Button({ href, children }: Props) {
  return (
    <Link
      href={href}
      className="group relative inline-flex h-12 items-center gap-2 overflow-hidden rounded-full bg-black px-7 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] transition-shadow duration-500 hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)]"
    >
      <span className="absolute inset-0 translate-y-full rounded-full bg-neutral-700 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
      <span className="relative text-white">{children}</span>
      <span className="relative h-4 w-4 overflow-hidden">
        <ArrowUpRight
          size={16}
          className="absolute inset-0 text-white transition-transform duration-500 group-hover:-translate-y-4 group-hover:translate-x-4"
        />
        <ArrowUpRight
          size={16}
          className="absolute inset-0 -translate-x-4 translate-y-4 text-white transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0"
        />
      </span>
    </Link>
  );
}
