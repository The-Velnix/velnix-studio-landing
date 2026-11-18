import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useLocation,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SmoothScroll } from "../components/smooth-scroll";
import { Container, SiteFooter, SiteHeader } from "../components/site-shell";

function NotFoundComponent() {
  return (
    <main className="min-h-screen bg-[#F3F0E8] text-[#242522]">
      <SiteHeader />
      <section className="flex min-h-[80svh] items-center border-b border-[#242522]/[0.08] pb-20 pt-32">
        <Container>
          <div className="mx-auto max-w-2xl rounded-[18px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-8 shadow-[0_8px_24px_rgba(0,0,0,0.06)] sm:p-12">
            <div className="flex items-center justify-between border-b border-[#242522]/[0.08] pb-4 font-mono text-[12px] text-[#74766E]">
              <span>Route status &middot; 404 Not found</span>
              <span className="tabular-nums">404</span>
            </div>

            <h1 className="mt-8 font-display text-[clamp(3.5rem,12vw,7rem)] font-medium leading-none tracking-[-0.03em] text-[#172B25] tabular-nums">
              404
            </h1>

            <h2 className="mt-4 font-display text-2xl font-medium tracking-[-0.02em] text-[#242522] md:text-3xl">
              This route is not in production
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-7 text-[#52544E] md:text-base">
              The page may have moved or the address may contain a typo. Return to the studio
              overview or explore our shipped work.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-[#242522]/[0.08] pt-6">
              <Link
                to="/"
                className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-[#C66B45] px-5 text-sm font-medium text-[#FAF8F3] transition-colors duration-150 hover:bg-[#B05A36]"
              >
                <span>Return home</span>
                <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
              </Link>
              <Link
                to="/work"
                className="inline-flex h-11 items-center rounded-[8px] border border-[#242522]/[0.14] bg-[#F3F0E8] px-5 text-sm font-medium text-[#242522] transition-colors duration-150 hover:bg-[#EAE5D9]"
              >
                Explore selected work
              </Link>
            </div>
          </div>
        </Container>
      </section>
      <SiteFooter />
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F3F0E8] px-6 text-[#242522]">
      <div className="w-full max-w-md rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-8 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
        <p className="font-mono text-[12px] text-[#C66B45]">Runtime exception</p>
        <h1 className="mt-3 font-display text-2xl font-medium tracking-[-0.02em] text-[#242522]">
          This view failed to render
        </h1>
        <p className="mt-2.5 text-sm leading-6 text-[#52544E]">
          An unexpected error interrupted this route. Retry loading or return to the homepage.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 border-t border-[#242522]/[0.08] pt-6">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex h-11 cursor-pointer items-center justify-center rounded-[8px] bg-[#C66B45] px-5 text-sm font-medium text-[#FAF8F3] transition-colors duration-150 hover:bg-[#B05A36]"
          >
            Try again
          </button>
          <Link
            to="/"
            className="inline-flex h-11 items-center justify-center rounded-[8px] border border-[#242522]/[0.14] bg-[#F3F0E8] px-5 text-sm font-medium text-[#242522] transition-colors duration-150 hover:bg-[#EAE5D9]"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Velnix — Engineering what's next" },
      {
        name: "description",
        content:
          "We design, engineer and ship web platforms, mobile apps, Go infrastructure and grounded AI with direct founder ownership.",
      },
      { name: "author", content: "Velnix" },
      { name: "theme-color", content: "#F3F0E8" },
      {
        property: "og:title",
        content: "Velnix — Engineering what's next",
      },
      {
        property: "og:description",
        content:
          "We design, engineer and ship web platforms, mobile apps, Go infrastructure and grounded AI.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@The_Velnix" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "alternate icon", type: "image/png", href: "/velnix-mark-dark.png" },
      { rel: "apple-touch-icon", href: "/velnix-mark-light.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap",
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
      <body className="bg-[#F3F0E8] text-[#242522] antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RouteScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace(/^#/, "");
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname, location.hash]);

  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SmoothScroll />
      <RouteScrollManager />
      <Outlet />
    </QueryClientProvider>
  );
}
