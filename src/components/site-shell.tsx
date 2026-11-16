import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { CAPABILITIES, COMPANY_INFO } from "@/lib/velnix-data";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}

export function Brand({ showTagline = false }: { light?: boolean; showTagline?: boolean }) {
  return (
    <Link
      to="/"
      aria-label="The Velnix home"
      className="group inline-flex items-center gap-3 focus-visible:outline-none"
    >
      <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-[#1A0285]/90 via-[#101722] to-[#1F727E]/70 p-1.5 transition-all duration-300 group-hover:border-[#00FFC6]/50 group-hover:shadow-[0_0_20px_rgba(0,255,198,0.18)]">
        <img
          src="/velnix-mark-light.png"
          alt="The Velnix logo"
          width={1206}
          height={978}
          className="h-5 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </span>
      <span className="flex flex-col">
        <span className="font-display text-[15px] font-bold tracking-[0.14em] text-[#F5F7FA] transition-colors duration-300 group-hover:text-[#00FFC6]">
          {COMPANY_INFO.wordmark}
        </span>
        {showTagline && (
          <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-[#A6B0BD]">
            Product &amp; Engineering Studio
          </span>
        )}
      </span>
    </Link>
  );
}

export function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  const isLocal = href.startsWith("/") && !href.startsWith("/#") && !href.startsWith("http");

  const classes =
    "group inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-[#101722] px-5 text-sm font-medium text-[#F5F7FA] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00FFC6]/60 hover:text-[#00FFC6] " +
    className;

  const inner = (
    <>
      <span>{children}</span>
      <ArrowUpRight className="h-4 w-4 text-[#46D1BF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00FFC6]" />
    </>
  );

  return isLocal ? (
    <Link to={href} className={classes}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={classes}>
      {inner}
    </a>
  );
}

const NAV_ITEMS = [
  { label: "Home", to: "/", ariaLabel: "Go to home page" },
  { label: "Services", to: "/services", ariaLabel: "Explore capabilities and services" },
  { label: "Work", to: "/work", ariaLabel: "View selected work" },
  { label: "Process", to: "/process", ariaLabel: "See our engineering process" },
  { label: "About", to: "/about", ariaLabel: "Learn about The Velnix" },
  { label: "Blog", to: "/blog", ariaLabel: "Read field notes and articles" },
] as const;

export function SiteHeader() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (to: string) => {
    if (to === "/") return location.pathname === "/";
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/[0.08] bg-[#080B12]/85 py-3 shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
            : "border-b border-transparent bg-gradient-to-b from-[#080B12]/75 via-[#080B12]/35 to-transparent py-5"
        }`}
      >
        <Container>
          <div className="flex items-center justify-between gap-4">
            <Brand />

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-1 rounded-full border border-white/[0.07] bg-[#101722]/60 p-1 backdrop-blur-xl lg:flex"
            >
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-label={item.ariaLabel}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
                      active ? "text-[#F5F7FA]" : "text-[#A6B0BD] hover:text-[#F5F7FA]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="velnix-nav-active"
                        transition={
                          reduce ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 30 }
                        }
                        className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.07]"
                      />
                    )}
                    <span className="relative flex items-center gap-2">
                      {active && <span className="h-1.5 w-1.5 rounded-full bg-[#00FFC6]" />}
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Primary CTA & Mobile Trigger */}
            <div className="flex items-center gap-3">
              <Link
                to="/contact"
                className="group hidden h-10 items-center gap-2 rounded-full border border-[#00FFC6]/40 bg-[#00FFC6] px-5 text-[13px] font-semibold text-[#080B12] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#46D1BF] hover:border-[#46D1BF] lg:inline-flex"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="velnix-mobile-menu"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#101722]/90 text-[#F5F7FA] transition-colors hover:border-[#46D1BF] hover:text-[#00FFC6] lg:hidden cursor-pointer"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="velnix-mobile-menu"
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-[#080B12]/98 px-6 pb-10 pt-24 backdrop-blur-2xl lg:hidden"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full velnix-glow-purple opacity-60 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full velnix-glow-teal opacity-50 blur-3xl" />

            <div className="relative flex flex-1 flex-col justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#46D1BF]">
                  Navigation
                </p>
                <nav
                  aria-label="Mobile navigation"
                  className="mt-5 flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]"
                >
                  {NAV_ITEMS.map((item, idx) => {
                    const active = isActive(item.to);
                    return (
                      <motion.div
                        key={item.to}
                        initial={reduce ? false : { opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35, delay: idx * 0.045 }}
                      >
                        <Link
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                          className="group flex items-center justify-between py-4"
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={`h-2 w-2 rounded-full transition-transform duration-300 ${
                                active
                                  ? "scale-100 bg-[#00FFC6]"
                                  : "scale-50 bg-white/20 group-hover:scale-100 group-hover:bg-[#46D1BF]"
                              }`}
                            />
                            <span
                              className={`font-display text-3xl font-semibold tracking-[-0.03em] ${
                                active
                                  ? "text-[#00FFC6]"
                                  : "text-[#F5F7FA] group-hover:text-[#46D1BF]"
                              }`}
                            >
                              {item.label}
                            </span>
                          </span>
                          <span className="font-mono text-[10px] tracking-widest text-[#A6B0BD]/60">
                            0{idx + 1}
                          </span>
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>

                <div className="mt-8">
                  <Link
                    to="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#00FFC6] font-semibold text-[#080B12] transition-colors hover:bg-[#46D1BF]"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="mt-10 space-y-5 border-t border-white/[0.08] pt-6">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#A6B0BD]/70">
                    Direct Contact
                  </p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="mt-1.5 block text-base font-medium text-[#F5F7FA] hover:text-[#00FFC6]"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
                <div className="flex flex-wrap gap-2">
                  {COMPANY_INFO.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/10 bg-[#101722] px-3.5 py-1.5 text-xs text-[#A6B0BD] transition-colors hover:border-[#46D1BF] hover:text-[#F5F7FA]"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#080B12] text-[#F5F7FA]">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-45" />
      <div className="pointer-events-none absolute -top-40 left-1/4 h-80 w-80 rounded-full velnix-glow-purple opacity-40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 right-1/4 h-80 w-80 rounded-full velnix-glow-teal opacity-35 blur-3xl" />

      <img
        src="/velnix-mark-light.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-12 h-72 w-auto opacity-[0.025] md:h-[24rem]"
      />

      <Container className="relative z-10 py-16 md:py-20">
        <div className="grid gap-10 pb-14 md:grid-cols-2 lg:grid-cols-[1.45fr_0.85fr_1fr_0.85fr_1.35fr]">
          {/* Studio Identity */}
          <div className="space-y-5">
            <Brand showTagline />
            <p className="max-w-xs text-sm leading-7 text-[#A6B0BD]">
              Product strategy, design, and engineering for teams moving from ambitious ideas to
              dependable digital products.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#101722]/90 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#46D1BF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00FFC6]" />
              Founded {COMPANY_INFO.founded}
            </div>
          </div>

          {/* Navigation */}
          <FooterColumn
            title="Navigate"
            links={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Work", href: "/work" },
              { label: "Process", href: "/process" },
              { label: "About Us", href: "/about" },
              { label: "Blog", href: "/blog" },
              { label: "Start a Project", href: "/contact" },
            ]}
          />

          {/* Core Capabilities */}
          <FooterColumn
            title="Capabilities"
            links={CAPABILITIES.slice(0, 6).map((cap) => ({
              label: cap.title,
              href: `/services#${cap.slug}`,
            }))}
          />

          {/* Socials */}
          <FooterColumn
            title="Social"
            links={COMPANY_INFO.socials.map((s) => ({
              label: s.label,
              href: s.href,
              external: true,
            }))}
          />

          {/* Address & Contact */}
          <div className="space-y-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6B0BD]/70">
                Contact
              </p>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F7FA] transition-colors hover:text-[#00FFC6]"
              >
                {COMPANY_INFO.email}
                <ArrowUpRight className="h-3.5 w-3.5 text-[#46D1BF]" />
              </a>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6B0BD]/70">
                Studio Address
              </p>
              <address className="mt-3 not-italic text-sm leading-6 text-[#A6B0BD]">
                {COMPANY_INFO.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#101722]/85 p-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#46D1BF]">
                Office Hours
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#F5F7FA]">
                {COMPANY_INFO.officeHours}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Strip */}
        <div className="flex flex-col gap-4 border-t border-white/[0.08] pt-8 text-xs text-[#A6B0BD] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em]">
            <span>
              &copy; {new Date().getFullYear()} {COMPANY_INFO.name}
            </span>
            <Link to="/privacy" className="transition-colors hover:text-[#00FFC6]">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-[#00FFC6]">
              Terms
            </Link>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A6B0BD]/70">
            Built with care. Shipped with discipline.
          </p>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: Array<{ label: string; href: string; external?: boolean }>;
}) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6B0BD]/70">{title}</p>
      <ul className="mt-4 flex flex-col items-start gap-2.5 text-sm">
        {links.map((item) => {
          const isInternalRoute =
            !item.external && item.href.startsWith("/") && !item.href.includes("#");

          return (
            <li key={item.label}>
              {isInternalRoute ? (
                <Link
                  to={item.href}
                  className="inline-block text-[#A6B0BD] transition-all duration-200 hover:translate-x-1 hover:text-[#00FFC6]"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="inline-block text-[#A6B0BD] transition-all duration-200 hover:translate-x-1 hover:text-[#00FFC6]"
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
