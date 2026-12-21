import { Link } from "@tanstack/react-router";

import { logo } from "@/data/images";
import { cn } from "@/lib/utils";

export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      to="/"
      aria-label="BH FS Consulting home"
      onClick={onClick}
      className="inline-flex shrink-0"
    >
      <img
        src={logo}
        alt="BH FS Consulting business logo"
        width="1200"
        height="1200"
        className={cn("h-14 w-auto max-w-full bg-transparent", className)}
      />
    </Link>
  );
}
