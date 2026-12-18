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
        alt="BH FS Consulting"
        width="1342"
        height="374"
        className={cn("h-auto w-48 max-w-full bg-transparent", className)}
      />
    </Link>
  );
}
