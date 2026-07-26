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
      className="
      inline-flex
      items-center
      gap-2
      rounded-full
      bg-black
      px-6
      py-3
      text-sm
      font-semibold
      text-white
      transition-all
      duration-300
      hover:-translate-y-1
        hover:shadow-xl
      hover:bg-neutral-800
      "
    >
      <span className="text-white">
        {children}
      </span>

      <ArrowUpRight
        size={16}
        className="text-white"
      />
    </Link>
  );
}