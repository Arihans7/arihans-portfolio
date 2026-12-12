import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface Props {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  dark?: boolean;
  className?: string;
}

/** Outlined pill with a fill-sweep hover and sliding arrow. */
export default function PillLink({
  href,
  children,
  external,
  dark = false,
  className,
}: Props) {
  const classes = cn(
    "group relative inline-flex items-center gap-2 overflow-hidden rounded-full border px-6 py-3 text-sm font-semibold transition-colors duration-500",
    dark
      ? "border-white/30 text-white hover:border-white hover:text-black"
      : "border-neutral-300 bg-[#F7F5F2] text-black hover:border-black hover:text-white",
    className
  );

  const inner = (
    <>
      <span
        className={cn(
          "absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0",
          dark ? "bg-white" : "bg-black"
        )}
      />
      <span className="relative">{children}</span>
      <ArrowUpRight
        size={16}
        className="relative transition-transform duration-500 group-hover:rotate-45"
      />
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
