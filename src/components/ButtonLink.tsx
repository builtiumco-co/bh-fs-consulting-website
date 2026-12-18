import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type AppPath =
  | "/"
  | "/food-safety"
  | "/janitorial-sanitation"
  | "/about"
  | "/insights"
  | "/insights/understanding-haccp"
  | "/insights/sqf-certification-preparation"
  | "/insights/importance-of-sanitation-procedures"
  | "/contact";

type ButtonLinkProps = {
  to: AppPath;
  children: ReactNode;
  variant?: "primary" | "outline" | "light" | "text";
  className?: string;
  arrow?: boolean;
};

const variants = {
  primary:
    "bg-accent text-accent-foreground border-accent hover:bg-accent/90 hover:border-accent/90 shadow-sm",
  outline:
    "bg-transparent text-foreground border-foreground/25 hover:border-accent hover:text-accent",
  light:
    "bg-background text-foreground border-background hover:bg-accent-soft hover:border-accent-soft",
  text: "border-transparent text-primary px-0 py-0 hover:text-accent",
};

export function ButtonLink({
  to,
  children,
  variant = "primary",
  className,
  arrow = true,
}: ButtonLinkProps) {
  return (
    <Link
      to={to}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-3 rounded-sm border px-6 py-3 text-sm font-semibold tracking-tight transition-all duration-200",
        variants[variant],
        className,
      )}
    >
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </Link>
  );
}
