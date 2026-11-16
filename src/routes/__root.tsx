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
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SmoothScroll } from "../components/smooth-scroll";
import { Container, SiteFooter, SiteHeader } from "../components/site-shell";

function NotFoundComponent() {
  const reduce = useReducedMotion();
  return (
    <main className="min-h-screen bg-[#080B12] text-[#F5F7FA]">
      <SiteHeader />
      <section className="relative flex min-h-[85svh] items-center overflow-hidden border-b border-white/[0.08] pb-20 pt-28">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-60 [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full velnix-glow-purple opacity-55 blur-3xl" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#46D1BF]/30 [animation:hero-orbit_40s_linear_infinite] md:h-[480px] md:w-[480px]">
          <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00FFC6] shadow-[0_0_24px_#00FFC6]" />
        </div>

        <Container className="relative z-10 text-center">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#46D1BF]"
          >
            Route Status / 404 Not Found
          </motion.p>
          <div className="mt-4 overflow-hidden">
            <motion.h1
              initial={reduce ? false : { y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.85, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(6.5rem,22vw,16rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-[#F5F7FA]"
            >
              404
            </motion.h1>
          </div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
          >
            <h2 className="mt-6 font-display text-3xl font-semibold tracking-[-0.03em] md:text-5xl">
              This route never{" "}
              <span className="font-accent italic font-normal text-[#46D1BF]">shipped.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#A6B0BD] md:text-base">
              The page may have moved, changed name, or never made it into production. Explore our
              work or head back to the studio homepage.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#00FFC6] px-6 text-sm font-semibold text-[#080B12] transition-all hover:-translate-y-0.5 hover:bg-[#46D1BF]"
              >
                <span>Return home</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/work"
                className="inline-flex h-12 items-center rounded-full border border-white/15 bg-[#101722] px-6 text-sm font-semibold text-[#F5F7FA] transition-all hover:-translate-y-0.5 hover:border-[#46D1BF]"
              >
                Explore our work
              </Link>
            </div>
          </motion.div>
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
    <div className="flex min-h-screen items-center justify-center bg-[#080B12] px-4 text-[#F5F7FA]">
      <div className="max-w-md rounded-3xl border border-white/10 bg-[#101722] p-8 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#46D1BF]">
          Runtime Exception
        </p>
        <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F5F7FA]">
          This page didn&apos;t load
        </h1>
        <p className="mt-2 text-sm text-[#A6B0BD]">
          Something unexpected occurred while rendering this view. Try refreshing or return home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex h-10 items-center justify-center rounded-full bg-[#00FFC6] px-5 text-sm font-semibold text-[#080B12] transition-colors hover:bg-[#46D1BF] cursor-pointer"
          >
            Try again
          </button>
          <Link
            to="/"
            className="inline-flex h-10 items-center justify-center rounded-full border border-white/15 bg-[#080B12] px-5 text-sm font-medium text-[#F5F7FA] transition-colors hover:border-[#46D1BF]"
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
      { title: "The Velnix — Digital Product, AI & Engineering Studio" },
      {
        name: "description",
        content:
          "We turn ambitious product ideas into dependable digital products through strategy, design, engineering, and intelligent technology.",
      },
      { name: "author", content: "The Velnix" },
      { name: "theme-color", content: "#080B12" },
      {
        property: "og:title",
        content: "The Velnix — Ideas are easy. Shipping is the art.",
      },
      {
        property: "og:description",
        content:
          "Digital product, AI, and creative engineering studio building scalable software, mobile apps, and intelligent automation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@The_Velnix" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "alternate icon", type: "image/png", href: "/velnix-mark-light.png" },
      { rel: "apple-touch-icon", href: "/velnix-mark-light.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Azeret+Mono:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap",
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
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="bg-[#080B12] text-[#F5F7FA] antialiased">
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
