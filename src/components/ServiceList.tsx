import { Check } from "lucide-react";

export function ServiceList({
  services,
}: {
  services: ReadonlyArray<{ title: string; summary: string; detail: string }>;
}) {
  return (
    <div className="border-t border-border">
      {services.map((service, index) => (
        <article
          key={service.title}
          className="grid gap-5 border-b border-border py-9 sm:py-11 lg:grid-cols-[80px_0.85fr_1.15fr] lg:gap-10"
        >
          <div className="flex items-center gap-4 lg:block">
            <span className="font-display text-3xl text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span aria-hidden="true" className="h-px w-10 bg-border lg:mt-5 lg:block" />
          </div>
          <div>
            <h3 className="font-display text-3xl leading-tight text-foreground">{service.title}</h3>
            <p className="mt-4 flex items-start gap-2 text-sm font-semibold leading-6 text-primary">
              <Check aria-hidden="true" className="mt-1 size-4 shrink-0" />
              Considered around your operation
            </p>
          </div>
          <div className="max-w-2xl">
            <p className="text-lg leading-8 text-foreground">{service.summary}</p>
            <p className="mt-4 leading-7 text-muted-foreground">{service.detail}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
