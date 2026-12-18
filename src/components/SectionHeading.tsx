import { cn } from "@/lib/utils";

export function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p
      className={cn(
        "mb-5 flex items-center gap-3 text-[0.7rem] font-bold tracking-[0.2em] uppercase",
        light ? "text-background/70" : "text-accent",
      )}
    >
      <span
        aria-hidden="true"
        className={cn("h-px w-7", light ? "bg-background/45" : "bg-accent")}
      />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      {align === "center" && eyebrow ? null : null}
      <h2 className="font-display text-4xl leading-[1.08] tracking-[-0.02em] text-foreground sm:text-5xl">
        {title}
      </h2>
      {copy && (
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
          {copy}
        </p>
      )}
    </div>
  );
}
