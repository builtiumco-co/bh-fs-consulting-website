import { Link, useLocation } from "@tanstack/react-router";
import { Mail, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { ButtonLink } from "@/components/ButtonLink";
import { Logo } from "@/components/Logo";
import { email, navigation, phoneDisplay, phoneHref } from "@/data/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const closeButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
      if (event.key === "Tab") {
        const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled])",
        );
        const first = focusable?.[0];
        const last = focusable?.[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first && last) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last && first) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between px-5 text-[0.7rem] font-medium tracking-wide sm:px-8 lg:px-14 xl:px-20">
          <p>
            Veteran-Owned{" "}
            <span aria-hidden="true" className="mx-2 text-primary-foreground/40">
              •
            </span>{" "}
            Community-Driven
          </p>
          <div className="flex items-center gap-5">
            <a
              className="hidden items-center gap-2 transition-colors hover:text-background sm:flex"
              href={`mailto:${email}`}
            >
              <Mail aria-hidden="true" className="size-3.5" />
              {email}
            </a>
            <a
              className="flex items-center gap-2 transition-colors hover:text-background"
              href={phoneHref}
            >
              <Phone aria-hidden="true" className="size-3.5" />
              {phoneDisplay}
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-8 lg:h-[86px] lg:px-14 xl:px-20">
        <Logo className="h-14 w-auto sm:h-16" />
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-accent after:scale-x-100" }}
              className="relative py-3 text-[0.82rem] font-semibold whitespace-nowrap text-foreground transition-colors after:absolute after:right-0 after:bottom-1 after:left-0 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:text-accent hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <ButtonLink to="/contact" className="min-h-11 px-5 py-2.5" arrow={false}>
            Request a Consultation
          </ButtonLink>
        </div>
        <button
          ref={menuButton}
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(true)}
          className="inline-flex size-11 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:bg-muted lg:hidden"
        >
          <Menu aria-hidden="true" className="size-5" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            className="absolute inset-0 h-full w-full cursor-default bg-foreground/55"
            onClick={() => setOpen(false)}
          />
          <div
            ref={panelRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="absolute inset-y-0 right-0 flex w-[min(90vw,420px)] flex-col overflow-y-auto bg-background px-6 py-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <Logo className="h-14 w-auto" onClick={() => setOpen(false)} />
              <button
                ref={closeButton}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => {
                  setOpen(false);
                  menuButton.current?.focus();
                }}
                className="inline-flex size-11 items-center justify-center rounded-sm border border-border hover:bg-muted"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <nav aria-label="Mobile navigation" className="mt-10 border-t border-border">
              {navigation.map((item, index) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  activeProps={{ className: "text-accent" }}
                  className={cn(
                    "flex items-center justify-between border-b border-border py-4 font-display text-2xl text-foreground transition-colors hover:text-accent",
                  )}
                >
                  {item.label}
                  <span aria-hidden="true" className="font-sans text-xs text-muted-foreground">
                    0{index + 1}
                  </span>
                </Link>
              ))}
            </nav>
            <ButtonLink to="/contact" className="mt-8 w-full">
              Request a Consultation
            </ButtonLink>
            <div className="mt-auto space-y-3 pt-10 text-sm">
              <a
                href={phoneHref}
                className="flex items-center gap-3 py-2 font-semibold text-primary"
              >
                <Phone aria-hidden="true" className="size-4" />
                {phoneDisplay}
              </a>
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 py-2 font-semibold text-primary"
              >
                <Mail aria-hidden="true" className="size-4" />
                {email}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
