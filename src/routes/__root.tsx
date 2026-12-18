import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  useLocation,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ButtonLink } from "@/components/ButtonLink";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen flex-col bg-background px-5 py-8 sm:px-8">
      <Logo className="w-52" />
      <div className="mx-auto flex w-full max-w-4xl flex-1 items-center py-16">
        <div className="grid w-full gap-10 md:grid-cols-[0.7fr_1.3fr] md:items-center">
          <p
            aria-hidden="true"
            className="font-display text-[9rem] leading-none text-secondary sm:text-[12rem]"
          >
            404
          </p>
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-accent uppercase">
              Page not found
            </p>
            <h1 className="mt-4 font-display text-5xl leading-tight">
              Let’s get you back on track.
            </h1>
            <p className="mt-5 max-w-lg leading-7 text-muted-foreground">
              The page you’re looking for may have moved or no longer exists. You can return home or
              tell us what you need.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/">Return Home</ButtonLink>
              <ButtonLink to="/contact" variant="outline">
                Contact Us
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-5">
      <div className="max-w-lg text-center">
        <Logo className="mx-auto mb-12 w-52" />
        <h1 className="font-display text-4xl">This page didn’t load</h1>
        <p className="mt-4 leading-7 text-muted-foreground">
          Something went wrong. Please try again, or return to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="min-h-12 rounded-sm bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground hover:bg-accent/90"
          >
            Try again
          </button>
          <ButtonLink to="/" variant="outline">
            Return Home
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "BH FS Consulting | Food Safety & Sanitation Experts" },
      {
        name: "description",
        content:
          "Professional food safety consulting and commercial sanitation services from BH FS Consulting.",
      },
      { name: "author", content: "BH FS Consulting Services LLC" },
      { name: "theme-color", content: "#f8f5ee" },
      { property: "og:title", content: "BH FS Consulting Services LLC" },
      { property: "og:description", content: "Protecting People. Strengthening Businesses." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function ScrollManager() {
  const location = useLocation();
  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname, location.hash]);
  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <ScrollManager />
      <a
        href="#main-content"
        className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-transform focus:translate-y-0"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
    </QueryClientProvider>
  );
}
