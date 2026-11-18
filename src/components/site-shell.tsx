import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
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
    <div className={`mx-auto w-full max-w-[1320px] px-6 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}

export function Brand({
  invert = false,
  showTagline = false,
}: {
  invert?: boolean;
  showTagline?: boolean;
}) {
  return (
    <Link
      to="/"
      aria-label="Velnix home"
      className="group inline-flex items-center gap-3 focus-visible:outline-none"
    >
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-[8px] border p-1.5 transition-colors duration-150 ${
          invert
            ? "border-[#F3F0E8]/[0.14] bg-[#11211C] group-hover:border-[#C66B45]"
            : "border-[#242522]/[0.08] bg-[#172B25] group-hover:border-[#C66B45]"
        }`}
      >
        <img
          src="/velnix-mark-light.png"
          alt="Velnix mark"
          width={1206}
          height={978}
          className="h-4 w-auto object-contain"
        />
      </span>
      <span className="flex flex-col">
        <span
          className={`font-display text-[17px] font-medium leading-none tracking-[-0.01em] transition-colors duration-150 ${
            invert
              ? "text-[#F3F0E8] group-hover:text-[#C66B45]"
              : "text-[#242522] group-hover:text-[#C66B45]"
          }`}
        >
          {COMPANY_INFO.wordmark}
        </span>
        {showTagline && (
          <span
            className={`mt-1 font-mono text-[11px] leading-none ${
              invert ? "text-[#B4B8A3]" : "text-[#74766E]"
            }`}
          >
            Product &amp; engineering studio
          </span>
        )}
      </span>
    </Link>
  );
}

export function ArrowLink({
  href,
  children,
  invert = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  invert?: boolean;
  className?: string;
}) {
  const isLocal = href.startsWith("/") && !href.startsWith("/#") && !href.startsWith("http");

  const classes = `group inline-flex h-11 items-center gap-2 rounded-[8px] border px-4 text-sm font-medium transition-colors duration-150 ${
    invert
      ? "border-[#F3F0E8]/[0.14] bg-[#11211C] text-[#F3F0E8] hover:border-[#C66B45] hover:bg-[#C66B45] hover:text-[#FAF8F3]"
      : "border-[#242522]/[0.12] bg-[#FAF8F3] text-[#242522] hover:border-[#242522]/25 hover:bg-[#EAE5D9]"
  } ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      <ArrowUpRight
        strokeWidth={1.5}
        className="h-4 w-4 text-[#74766E] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-current"
      />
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
  { label: "Home", to: "/", ariaLabel: "Go to Velnix home page" },
  { label: "Services", to: "/services", ariaLabel: "Explore Velnix services and capabilities" },
  { label: "Work", to: "/work", ariaLabel: "View selected Velnix projects" },
  { label: "Process", to: "/process", ariaLabel: "See how Velnix works" },
  { label: "About", to: "/about", ariaLabel: "Learn about Velnix" },
  { label: "Insights", to: "/blog", ariaLabel: "Read Velnix engineering insights" },
  { label: "Contact", to: "/contact", ariaLabel: "Contact Velnix" },
] as const;

export function SiteHeader() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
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
        className={`fixed inset-x-0 top-0 z-50 h-16 border-b border-[#242522]/[0.08] transition-colors duration-150 ${
          scrolled ? "bg-[#F3F0E8]/95 backdrop-blur-md" : "bg-[#F3F0E8]/85 backdrop-blur-sm"
        }`}
      >
        <Container className="flex h-full items-center justify-between gap-6">
          <Brand />

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-label={item.ariaLabel}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex h-9 items-center rounded-[8px] px-3 text-[14px] transition-colors duration-150 ${
                    active
                      ? "bg-[#EAE5D9] font-medium text-[#242522]"
                      : "font-normal text-[#52544E] hover:bg-[#EAE5D9]/60 hover:text-[#242522]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Primary Action & Mobile Drawer Button */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden h-9 items-center gap-2 rounded-[8px] bg-[#242522] px-4 text-[14px] font-medium text-[#F3F0E8] transition-colors duration-150 hover:bg-[#172B25] lg:inline-flex"
            >
              <span>Start a project</span>
              <ArrowUpRight strokeWidth={1.5} className="h-4 w-4 text-[#B4B8A3]" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="velnix-mobile-menu"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[8px] border border-[#242522]/[0.12] bg-[#FAF8F3] text-[#242522] transition-colors duration-150 hover:bg-[#EAE5D9] lg:hidden"
            >
              {mobileOpen ? (
                <X strokeWidth={1.5} className="h-4 w-4" />
              ) : (
                <Menu strokeWidth={1.5} className="h-4 w-4" />
              )}
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Fullscreen Menu */}
      {mobileOpen && (
        <div
          id="velnix-mobile-menu"
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-[#172B25] px-6 pb-10 pt-24 text-[#F3F0E8] lg:hidden"
        >
          <div className="flex flex-1 flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-[#F3F0E8]/[0.08] pb-3 font-mono text-[12px] text-[#B4B8A3]">
                <span>Directory</span>
                <span className="tabular-nums text-[#C66B45]">01 &ndash; 07</span>
              </div>

              <nav
                aria-label="Mobile navigation"
                className="flex flex-col divide-y divide-[#F3F0E8]/[0.08] border-b border-[#F3F0E8]/[0.08]"
              >
                {NAV_ITEMS.map((item, idx) => {
                  const active = isActive(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className="group flex items-center justify-between py-4"
                    >
                      <span
                        className={`font-display text-2xl font-medium tracking-[-0.02em] ${
                          active
                            ? "text-[#C66B45]"
                            : "text-[#F3F0E8] transition-colors duration-150 group-hover:text-[#C66B45]"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="font-mono text-[12px] tabular-nums text-[#B4B8A3]">
                        0{idx + 1}
                      </span>
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-8">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-[#C66B45] text-sm font-medium text-[#FAF8F3] transition-colors duration-150 hover:bg-[#B05A36]"
                >
                  <span>Start a project</span>
                  <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="mt-10 space-y-5 border-t border-[#F3F0E8]/[0.08] pt-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[12px] text-[#B4B8A3]">Direct contact</p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="mt-1 block text-base font-medium text-[#F3F0E8] hover:text-[#C66B45]"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
                <div>
                  <p className="font-mono text-[12px] text-[#B4B8A3]">Studio location</p>
                  <p className="mt-1 text-sm text-[#B4B8A3]">Anand, Gujarat, India</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {COMPANY_INFO.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-[6px] border border-[#F3F0E8]/[0.14] bg-[#11211C] px-3 py-1.5 text-xs text-[#F3F0E8] transition-colors duration-150 hover:border-[#C66B45] hover:text-[#C66B45]"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[#F3F0E8]/[0.08] bg-[#172B25] text-[#F3F0E8]">
      <Container className="py-16 md:py-20">
        {/* Top Masthead Row */}
        <div className="grid gap-8 border-b border-[#F3F0E8]/[0.08] pb-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <p className="font-mono text-[12px] text-[#B4B8A3]">
              Velnix &middot; Product design &amp; software engineering
            </p>
            <p className="mt-3 font-display text-[clamp(2.2rem,4.4vw,3.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#F3F0E8]">
              Engineering what&apos;s next
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-sm text-sm leading-6 text-[#B4B8A3] lg:text-right">
              Built in Anand, partnering with ambitious product teams worldwide. Direct engineering
              leadership from brief to production.
            </p>
            <Link
              to="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-[#C66B45] px-5 text-sm font-medium text-[#FAF8F3] transition-colors duration-150 hover:bg-[#B05A36]"
            >
              <span>Start a project</span>
              <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Hairline Grid Cells */}
        <div className="grid border-b border-[#F3F0E8]/[0.08] md:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_1fr_1.15fr]">
          <div className="border-b border-[#F3F0E8]/[0.08] py-10 md:border-r md:pr-8 lg:border-b-0">
            <Brand invert showTagline />
            <p className="mt-5 max-w-xs text-sm leading-6 text-[#B4B8A3]">
              We design, engineer and build web platforms, mobile applications, infrastructure and
              grounded AI systems.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-[6px] border border-[#F3F0E8]/[0.1] bg-[#11211C] px-3 py-1.5 font-mono text-[12px] text-[#F3F0E8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4CC38A]" />
              Founded {COMPANY_INFO.founded}
            </div>
          </div>

          <div className="border-b border-[#F3F0E8]/[0.08] py-10 md:pl-8 lg:border-b-0 lg:border-r lg:px-8">
            <FooterColumn
              title="Directory"
              links={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "Work", href: "/work" },
                { label: "Process", href: "/process" },
                { label: "About", href: "/about" },
                { label: "Insights", href: "/blog" },
                { label: "Contact", href: "/contact" },
              ]}
            />
          </div>

          <div className="border-b border-[#F3F0E8]/[0.08] py-10 md:border-b-0 md:border-r md:pr-8 lg:px-8">
            <FooterColumn
              title="Capabilities"
              links={CAPABILITIES.slice(0, 6).map((cap) => ({
                label: cap.title,
                href: `/services#${cap.slug}`,
              }))}
            />
          </div>

          <div className="py-10 md:pl-8">
            <div className="space-y-6">
              <div>
                <p className="font-mono text-[12px] text-[#B4B8A3]">Direct email</p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="mt-2 inline-flex items-center gap-1.5 text-base font-medium text-[#F3F0E8] transition-colors duration-150 hover:text-[#C66B45]"
                >
                  {COMPANY_INFO.email}
                  <ArrowUpRight strokeWidth={1.5} className="h-4 w-4 text-[#C66B45]" />
                </a>
              </div>

              <div>
                <p className="font-mono text-[12px] text-[#B4B8A3]">Studio address</p>
                <address className="mt-2 not-italic text-sm leading-6 text-[#F3F0E8]/90">
                  {COMPANY_INFO.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div>
                <p className="font-mono text-[12px] text-[#B4B8A3]">Hours &amp; social</p>
                <p className="mt-1.5 font-mono text-[12px] tabular-nums text-[#F3F0E8]/85">
                  {COMPANY_INFO.officeHours}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {COMPANY_INFO.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-[6px] border border-[#F3F0E8]/[0.12] bg-[#11211C] px-3 py-1 text-xs text-[#F3F0E8] transition-colors duration-150 hover:border-[#C66B45] hover:text-[#C66B45]"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Colophon */}
        <div className="flex flex-col gap-4 pt-8 text-xs text-[#B4B8A3] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[12px]">
            <span>
              &copy; {new Date().getFullYear()} {COMPANY_INFO.legalName}
            </span>
            <Link to="/privacy" className="transition-colors duration-150 hover:text-[#F3F0E8]">
              Privacy policy
            </Link>
            <Link to="/terms" className="transition-colors duration-150 hover:text-[#F3F0E8]">
              Terms
            </Link>
          </div>
          <p className="font-mono text-[12px] text-[#B4B8A3]/80">
            Craft direction: unslop by @heydamir (CC BY 4.0)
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
      <p className="font-mono text-[12px] text-[#B4B8A3]">{title}</p>
      <ul className="mt-4 flex flex-col items-start gap-2.5 text-sm">
        {links.map((item) => {
          const isInternalRoute =
            !item.external && item.href.startsWith("/") && !item.href.includes("#");

          return (
            <li key={item.label}>
              {isInternalRoute ? (
                <Link
                  to={item.href}
                  className="inline-block text-[#F3F0E8]/85 transition-colors duration-150 hover:text-[#C66B45]"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="inline-block text-[#F3F0E8]/85 transition-colors duration-150 hover:text-[#C66B45]"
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
