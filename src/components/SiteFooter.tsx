import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

import { Logo } from "@/components/Logo";
import { vsbeSeal } from "@/data/images";
import { email, phoneDisplay, phoneHref, vsbeCredential } from "@/data/site";

const footerLinks = [
  { label: "Food Safety Consulting", to: "/food-safety" },
  { label: "Janitorial & Sanitation", to: "/janitorial-sanitation" },
  { label: "About", to: "/about" },
  { label: "Insights", to: "/insights" },
  { label: "Contact", to: "/contact" },
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms of Use", to: "/terms-of-use" },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-[1440px] px-5 pt-14 sm:px-8 sm:pt-20 lg:px-14 xl:px-20">
        <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_0.8fr] lg:gap-20">
          <div>
            <div className="inline-flex rounded-sm bg-background p-3">
              <Logo className="h-20 w-auto" />
            </div>
            <p className="mt-6 max-w-sm text-sm leading-7 text-background/65">
              Protecting communities through expert food safety consulting and professional
              sanitation services.
            </p>
            <p className="mt-5 text-xs font-bold tracking-[0.16em] text-background/85 uppercase">
              Veteran-Owned. Community-Driven.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <img
                src={vsbeSeal.src}
                alt={vsbeSeal.alt}
                width={vsbeSeal.width}
                height={vsbeSeal.height}
                loading="lazy"
                className="size-11 shrink-0 rounded-full bg-white p-0.5"
              />
              <span className="text-xs leading-5 text-background/65">{vsbeCredential.title}</span>
            </div>
          </div>
          <div>
            <h2 className="text-xs font-bold tracking-[0.18em] text-background/50 uppercase">
              Explore
            </h2>
            <nav aria-label="Footer navigation" className="mt-6 flex flex-col items-start gap-4">
              {footerLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="group flex items-center gap-2 text-sm text-background/75 transition-colors hover:text-background"
                >
                  {link.label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h2 className="text-xs font-bold tracking-[0.18em] text-background/50 uppercase">
              Start a Conversation
            </h2>
            <div className="mt-6 space-y-5">
              <a
                href={phoneHref}
                className="group flex items-start gap-3 text-sm text-background/75 transition-colors hover:text-background"
              >
                <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-soft" />
                <span>
                  <span className="mb-1 block text-xs text-background/45">Call us</span>
                  {phoneDisplay}
                </span>
              </a>
              <a
                href={`mailto:${email}`}
                className="group flex items-start gap-3 text-sm text-background/75 transition-colors hover:text-background"
              >
                <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-soft" />
                <span>
                  <span className="mb-1 block text-xs text-background/45">Email us</span>
                  {email}
                </span>
              </a>
            </div>
            <Link
              to="/contact"
              className="mt-7 inline-flex border-b border-accent-soft/60 pb-1 text-sm font-semibold text-background transition-colors hover:border-accent-soft hover:text-accent-soft"
            >
              Request a Consultation
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-background/15 py-6 text-xs text-background/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} BH FS Consulting Services LLC. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>
              Food Safety{" "}
              <span aria-hidden="true" className="mx-1.5">
                •
              </span>{" "}
              Quality Assurance{" "}
              <span aria-hidden="true" className="mx-1.5">
                •
              </span>{" "}
              Sanitation
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              |
            </span>
            <span>
              Designed &amp; developed by{" "}
              <a
                href="https://builtiumco.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-background/30 underline-offset-4 transition-colors hover:text-background hover:decoration-background"
              >
                Builtium
              </a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
