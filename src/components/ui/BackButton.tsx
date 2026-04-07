import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export const BackButton = ({ href }: { href: string }) => {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-neon hover:text-neon/80 transition-colors"
      aria-label="Go back to previous page"
    >
      <ChevronLeft size={16} />
      <span>Back</span>
    </Link>
  );
};
