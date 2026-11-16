import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FinalCtaSection } from "@/components/final-cta";
import { HeroVisual } from "@/components/hero-visual";
import { ProjectMockup } from "@/components/project-mockups";
import { Eyebrow, SectionIntro } from "@/components/section";
import { Container, SiteFooter, SiteHeader } from "@/components/site-shell";
import {
  BLOG_POSTS,
  CAPABILITIES,
  CASE_STUDIES,
  COMPANY_INFO,
  ENGAGEMENT_MODELS,
  FAQS,
  FOUNDERS,
  OPERATING_PRINCIPLES,
  PROCESS_STAGES,
  TECH_ECOSYSTEM,
} from "@/lib/velnix-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Velnix — Ideas are easy. Shipping is the art." },
      {
        name: "description",
        content:
          "We turn ambitious product ideas into dependable digital products through strategy, design, engineering, and intelligent technology.",
      },
      { property: "og:title", content: "The Velnix — Digital Product, AI & Engineering Studio" },
      {
        property: "og:description",
        content:
          "Product strategy, UI/UX design, software engineering, and AI systems for ambitious teams.",
      },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <main className="min-h-screen bg-[#080B12] text-[#F5F7FA]">
      <SiteHeader />
      <HeroSection />
      <BrandStatementSection />
      <CapabilitiesSection />
      <SelectedWorkSection />
      <WhyVelnixSection />
      <ProcessSection />
      <TechnologySection />
      <AboutPreviewSection />
      <InsightsSection />
      <FaqSection />
      <FinalCtaSection />
      <SiteFooter />
    </main>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 02 — Hero Experience                                                */
/* -------------------------------------------------------------------------- */

function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] pt-28 pb-20 md:pt-36 md:pb-28">
      {/* Subtle architectural background + Deep Purple / Deep Teal lighting */}
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-65 [mask-image:linear-gradient(to_bottom,black_45%,transparent_100%)]" />
      <div className="pointer-events-none absolute -left-36 top-0 h-[560px] w-[560px] rounded-full bg-[#1A0285]/45 blur-[140px]" />
      <div className="pointer-events-none absolute -right-28 top-1/4 h-[480px] w-[480px] rounded-full bg-[#1F727E]/30 blur-[140px]" />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* Left Typographic Composition */}
          <div className="max-w-3xl">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-[#101722]/90 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#00FFC6]" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F5F7FA]">
                {COMPANY_INFO.wordmark}
              </span>
              <span className="text-white/20">/</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#46D1BF]">
                Digital Product Studio
              </span>
            </motion.div>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 font-display text-[clamp(2.85rem,6.4vw,5.75rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-[#F5F7FA]"
            >
              <span className="block">{COMPANY_INFO.heroHeadline.line1}</span>
              <span className="mt-2 block bg-gradient-to-r from-[#46D1BF] via-[#359CBB] to-[#00FFC6] bg-clip-text text-transparent">
                {COMPANY_INFO.heroHeadline.line2}
              </span>
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 max-w-xl text-base leading-8 text-[#A6B0BD] sm:text-lg"
            >
              {COMPANY_INFO.heroSubtext}
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-col items-start gap-3.5 sm:flex-row sm:items-center"
            >
              <Link
                to="/contact"
                className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[#00FFC6] px-7 text-sm font-semibold text-[#080B12] shadow-[0_12px_34px_rgba(0,255,198,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#46D1BF]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                to="/work"
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-[#101722]/85 px-6 text-sm font-semibold text-[#F5F7FA] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#46D1BF]/60 hover:text-[#00FFC6]"
              >
                <span>Explore Our Work</span>
                <ChevronRight className="h-4 w-4 text-[#46D1BF] transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </motion.div>

            {/* Disciplines Index Bar */}
            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-12 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-4"
            >
              {[
                { label: "Strategy", detail: "Product & MVP Scope" },
                { label: "Design", detail: "UI/UX & Systems" },
                { label: "Engineering", detail: "Web, Mobile & Cloud" },
                { label: "Intelligence", detail: "AI, RAG & Automation" },
              ].map((pillar) => (
                <div key={pillar.label}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#46D1BF]">
                    {pillar.label}
                  </p>
                  <p className="mt-1 text-xs text-[#A6B0BD]">{pillar.detail}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Abstract 3D Interactive Visual */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <HeroVisual />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 03 — Brand Statement                                               */
/* -------------------------------------------------------------------------- */

function BrandStatementSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#101722]/45 py-24 md:py-32">
      <div className="pointer-events-none absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#1A0285]/25 blur-[130px]" />

      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <Eyebrow index="01">Brand Philosophy</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(2.35rem,5.2vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-[#F5F7FA]">
              We don&apos;t just build software.{" "}
              <span className="font-accent italic font-normal text-[#46D1BF]">
                We build what moves businesses forward.
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 border-l border-white/10 pl-6 sm:pl-8"
          >
            <p className="text-base leading-8 text-[#A6B0BD]">
              Good technology starts long before the first line of code. At The Velnix, product
              thinking, thoughtful interface design, and dependable engineering operate inside one
              cohesive studio—so nothing gets lost between strategy decks and production servers.
            </p>
            <p className="text-sm leading-7 text-[#A6B0BD]/85">
              Every system is shaped around real operational constraints, clear user journeys, and
              maintainable foundations designed to last beyond launch day.
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 04 — Capabilities / Services                                       */
/* -------------------------------------------------------------------------- */

function CapabilitiesSection() {
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id);
  const reduce = useReducedMotion();
  const activeCapability = CAPABILITIES.find((c) => c.id === activeId) ?? CAPABILITIES[0];

  return (
    <section id="services" className="relative border-b border-white/[0.08] py-24 md:py-32">
      <div className="pointer-events-none absolute left-0 top-20 h-80 w-80 rounded-full bg-[#1F727E]/20 blur-[130px]" />

      <Container className="relative z-10">
        <SectionIntro
          index="02"
          eyebrow="Capabilities & Services"
          titleText="Nine core disciplines. One accountable studio."
          body="Select a capability to inspect how we architect, design, and ship across the complete digital product lifecycle."
          action={
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#00FFC6] transition-colors hover:text-[#46D1BF]"
            >
              <span>Explore full capabilities directory</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          }
        />

        {/* Interactive Asymmetric Capability Explorer */}
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          {/* Left Interactive Index List */}
          <div className="divide-y divide-white/[0.07] rounded-3xl border border-white/[0.08] bg-[#101722]/60 p-2 sm:p-3">
            {CAPABILITIES.map((cap) => {
              const selected = cap.id === activeCapability.id;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveId(cap.id)}
                  onMouseEnter={() => setActiveId(cap.id)}
                  className={`group flex w-full items-center justify-between gap-4 rounded-2xl px-4 py-3.5 text-left transition-all duration-300 cursor-pointer ${
                    selected
                      ? "bg-[#151E2D] text-[#F5F7FA]"
                      : "text-[#A6B0BD] hover:bg-white/[0.03] hover:text-[#F5F7FA]"
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`font-mono text-[10px] tracking-widest transition-colors ${
                        selected ? "text-[#00FFC6]" : "text-[#A6B0BD]/60"
                      }`}
                    >
                      {cap.id}
                    </span>
                    <span className="truncate font-display text-lg font-semibold tracking-tight sm:text-xl">
                      {cap.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`hidden font-mono text-[9px] uppercase tracking-wider sm:inline-block ${
                        selected ? "text-[#46D1BF]" : "text-[#A6B0BD]/40"
                      }`}
                    >
                      {cap.shortTitle}
                    </span>
                    <ChevronRight
                      className={`h-4 w-4 transition-transform duration-300 ${
                        selected
                          ? "translate-x-0.5 text-[#00FFC6]"
                          : "text-[#A6B0BD]/40 group-hover:translate-x-0.5"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Active Capability Spotlight Panel */}
          <div className="lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCapability.id}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#101722] via-[#0C111B] to-[#080B12] p-7 shadow-[0_24px_64px_rgba(0,0,0,0.45)] sm:p-10"
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-25 blur-3xl"
                  style={{ backgroundColor: activeCapability.accent }}
                />
                <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-[#1A0285]/40 blur-3xl" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#46D1BF]">
                      Capability {activeCapability.id} / 09
                    </span>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: activeCapability.accent }}
                    />
                  </div>

                  <h3 className="mt-6 font-display text-3xl font-semibold tracking-[-0.03em] text-[#F5F7FA] sm:text-4xl">
                    {activeCapability.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-[#46D1BF]">
                    {activeCapability.summary}
                  </p>

                  <p className="mt-4 text-[15px] leading-7 text-[#A6B0BD]">
                    {activeCapability.description}
                  </p>

                  <div className="mt-7 border-t border-white/[0.08] pt-6">
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A6B0BD]/70">
                      What This Covers
                    </p>
                    <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {activeCapability.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-5 text-[#F5F7FA]/90"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00FFC6]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {activeCapability.labels.map((label) => (
                      <span
                        key={label}
                        className="rounded-full border border-white/10 bg-[#080B12]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#A6B0BD]"
                      >
                        {label}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                    <a
                      href={`/services#${activeCapability.slug}`}
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-[#00FFC6] transition-colors hover:text-[#46D1BF]"
                    >
                      <span>View {activeCapability.title} details</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                    <Link
                      to="/contact"
                      className="text-xs font-mono uppercase tracking-[0.16em] text-[#A6B0BD] transition-colors hover:text-[#F5F7FA]"
                    >
                      Scope a sprint &rarr;
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Focused Engagement Models Strip */}
        <div className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#46D1BF]">
              Engagement Models
            </p>
            <Link
              to="/services"
              className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6B0BD] hover:text-[#00FFC6]"
            >
              Compare models &rarr;
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_MODELS.map((model, idx) => (
              <motion.div
                key={model.n}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#101722]/75 p-6 transition-colors duration-300 hover:border-[#46D1BF]/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-[#00FFC6]">{model.n}</span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#A6B0BD]/70">
                      {model.time}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[#F5F7FA]">
                    {model.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#A6B0BD]">{model.text}</p>
                </div>
                <ul className="mt-5 space-y-1.5 border-t border-white/[0.07] pt-4">
                  {model.includes.map((inc) => (
                    <li key={inc} className="flex items-center gap-2 text-[11px] text-[#F5F7FA]/80">
                      <span className="h-1 w-1 rounded-full bg-[#46D1BF]" />
                      {inc}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 05 — Selected Work                                                 */
/* -------------------------------------------------------------------------- */

function SelectedWorkSection() {
  const reduce = useReducedMotion();
  const [featuredProject, ...remainingProjects] = CASE_STUDIES;

  return (
    <section
      id="work"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#101722]/35 py-24 md:py-32"
    >
      <div className="pointer-events-none absolute right-0 top-40 h-96 w-96 rounded-full bg-[#1A0285]/35 blur-[150px]" />

      <Container className="relative z-10">
        <SectionIntro
          index="03"
          eyebrow="Selected Work"
          titleText="Ideas become products. Products become impact."
          body="Real software products engineered around concrete technical and operational problems—from AI PR security pipelines to in-memory telemetry databases."
          action={
            <Link
              to="/work"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#00FFC6] transition-colors hover:text-[#46D1BF]"
            >
              <span>View full portfolio</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          }
        />

        {/* Flagship Full-Width Project Preview */}
        <motion.article
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#101722] via-[#0C111B] to-[#080B12] p-6 transition-all duration-300 hover:border-[#00FFC6]/40 sm:p-10"
        >
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[#00FFC6]/30 bg-[#00FFC6]/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#00FFC6]">
                  Case 01 / Flagship
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6B0BD]">
                  {featuredProject.category}
                </span>
              </div>

              <h3 className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] text-[#F5F7FA] sm:text-5xl">
                {featuredProject.name}
              </h3>

              <p className="mt-3 text-base font-medium text-[#46D1BF]">{featuredProject.tagline}</p>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#A6B0BD] sm:text-[15px]">
                {featuredProject.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {featuredProject.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-[#080B12]/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#A6B0BD]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/work/$id"
                  params={{ id: featuredProject.id }}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#00FFC6] px-6 text-sm font-semibold text-[#080B12] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#46D1BF]"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div>
              <ProjectMockup project={featuredProject} />
            </div>
          </div>
        </motion.article>

        {/* Varied Asymmetric Showcase Grid for Remaining 5 Projects */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {remainingProjects.map((project, idx) => {
            // Alternate asymmetric spans: 7 / 5 / 5 / 7 / 12
            const colSpan =
              idx === 0
                ? "lg:col-span-7"
                : idx === 1
                  ? "lg:col-span-5"
                  : idx === 2
                    ? "lg:col-span-5"
                    : idx === 3
                      ? "lg:col-span-7"
                      : "lg:col-span-12";

            const isWideRow = idx === 4;

            return (
              <motion.article
                key={project.id}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`${colSpan} group flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0C111B]/90 p-6 transition-all duration-300 hover:border-[#46D1BF]/45 sm:p-8`}
              >
                <div className={isWideRow ? "grid items-center gap-8 lg:grid-cols-2" : "space-y-6"}>
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#46D1BF]">
                        Case 0{idx + 2} / {project.category}
                      </span>
                      <span className="font-accent text-2xl italic text-white/30">
                        {project.mark}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-[#F5F7FA]">
                      <Link
                        to="/work/$id"
                        params={{ id: project.id }}
                        className="transition-colors hover:text-[#00FFC6]"
                      >
                        {project.name}
                      </Link>
                    </h3>

                    <p className="mt-2.5 text-sm leading-7 text-[#A6B0BD]">{project.tagline}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/10 bg-[#101722] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#A6B0BD]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6">
                      <Link
                        to="/work/$id"
                        params={{ id: project.id }}
                        className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-[#F5F7FA] transition-colors hover:text-[#00FFC6]"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="h-4 w-4 text-[#46D1BF] transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 group-hover/btn:text-[#00FFC6]" />
                      </Link>
                    </div>
                  </div>

                  <div>
                    <ProjectMockup project={project} compact={!isWideRow} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 06 — Why The Velnix                                                */
/* -------------------------------------------------------------------------- */

function WhyVelnixSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative border-b border-white/[0.08] py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/3 top-0 h-80 w-80 rounded-full bg-[#1F727E]/20 blur-[140px]" />

      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          {/* Sticky Editorial Column */}
          <div className="lg:sticky lg:top-28">
            <Eyebrow index="04">Why The Velnix</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[#F5F7FA]">
              Great products need more than great code.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-8 text-[#A6B0BD]">
              Software only matters when it solves the right business problem, earns user trust, and
              stays maintainable as requirements evolve. These six operating principles govern every
              decision we make.
            </p>
            <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#101722]/70 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00FFC6]">
                Studio Commitment
              </p>
              <p className="mt-2 text-sm leading-6 text-[#A6B0BD]">
                Full IP handover, weekly working software demonstrations, and direct collaboration
                with the founders and engineers building your product.
              </p>
            </div>
          </div>

          {/* 6 Operating Principles Editorial List */}
          <div className="grid gap-4 sm:grid-cols-2">
            {OPERATING_PRINCIPLES.map((principle, idx) => (
              <motion.article
                key={principle.n}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#101722]/65 p-7 transition-all duration-300 hover:border-[#46D1BF]/45 hover:bg-[#101722]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#00FFC6]">
                    {principle.n}
                  </span>
                  <span className="h-1.5 w-8 rounded-full bg-white/10 transition-colors group-hover:bg-[#46D1BF]" />
                </div>
                <div className="mt-8">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F5F7FA]">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#A6B0BD]">{principle.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 07 — Our Process                                                   */
/* -------------------------------------------------------------------------- */

function ProcessSection() {
  const reduce = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 25%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 22,
    restDelta: 0.001,
  });

  return (
    <section
      id="process"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#101722]/40 py-24 md:py-32"
    >
      <div className="pointer-events-none absolute -left-24 bottom-20 h-96 w-96 rounded-full bg-[#1A0285]/35 blur-[150px]" />

      <Container className="relative z-10">
        <SectionIntro
          index="05"
          eyebrow="Our Process"
          titleText="From first thought to production."
          body="Five structured stages take your product from initial alignment to live operations—with zero black boxes and working demos every week."
          action={
            <Link
              to="/process"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#00FFC6] transition-colors hover:text-[#46D1BF]"
            >
              <span>Deep dive into our delivery stages</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          }
        />

        {/* Scroll-Progressed Timeline */}
        <div ref={timelineRef} className="relative mt-14">
          <div className="absolute bottom-0 left-5 top-0 w-px bg-white/10 lg:left-1/2 lg:-translate-x-1/2">
            <motion.div
              className="h-full w-full origin-top bg-gradient-to-b from-[#1A0285] via-[#359CBB] to-[#00FFC6]"
              style={reduce ? undefined : { scaleY: smoothProgress }}
            />
          </div>

          <ol className="relative space-y-10 lg:space-y-4">
            {PROCESS_STAGES.map((stage, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.li
                  key={stage.id}
                  initial={reduce ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="relative grid lg:grid-cols-2 lg:gap-16"
                >
                  {/* Node */}
                  <div className="absolute left-5 top-4 z-10 flex -translate-x-1/2 items-center justify-center lg:left-1/2 lg:top-8">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#46D1BF]/50 bg-[#080B12] font-mono text-[10px] font-semibold text-[#00FFC6] shadow-[0_0_24px_rgba(70,209,191,0.22)]">
                      {stage.id}
                    </span>
                  </div>

                  {/* Content Card */}
                  <div
                    className={`pl-14 lg:pl-0 ${
                      isEven ? "lg:col-start-1 lg:pr-16 lg:text-right" : "lg:col-start-2 lg:pl-16"
                    }`}
                  >
                    <div className="rounded-2xl border border-white/[0.08] bg-[#0C111B]/95 p-6 transition-colors hover:border-[#46D1BF]/40 sm:p-8">
                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          isEven ? "lg:justify-end" : ""
                        }`}
                      >
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#46D1BF]">
                          {stage.id}. {stage.phase}
                        </span>
                        <span className="text-white/20">&mdash;</span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00FFC6]">
                          {stage.label}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F5F7FA]">
                        {stage.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-[#A6B0BD]">{stage.detail}</p>

                      <div
                        className={`mt-5 flex flex-wrap gap-2 ${isEven ? "lg:justify-end" : ""}`}
                      >
                        {stage.outputs.map((out) => (
                          <span
                            key={out}
                            className="rounded-full border border-white/10 bg-[#101722] px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-[#A6B0BD]"
                          >
                            {out}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Empty opposing grid cell */}
                  <div
                    className={`hidden lg:block ${
                      isEven ? "lg:col-start-2" : "lg:col-start-1 lg:row-start-1"
                    }`}
                    aria-hidden="true"
                  />
                </motion.li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 08 — Technology and Engineering                                    */
/* -------------------------------------------------------------------------- */

function TechnologySection() {
  const [selectedLayer, setSelectedLayer] = useState<string>("all");
  const reduce = useReducedMotion();

  const visibleGroups =
    selectedLayer === "all"
      ? TECH_ECOSYSTEM
      : TECH_ECOSYSTEM.filter((group) => group.id === selectedLayer);

  return (
    <section className="relative border-b border-white/[0.08] py-24 md:py-32">
      <Container>
        <SectionIntro
          index="06"
          eyebrow="Technology & Engineering"
          titleText="Verified stacks behind real shipped systems."
          body="We choose proven technologies that balance developer velocity, operational visibility, and long-term maintainability—never hype for its own sake."
        />

        {/* Layer Filter Bar */}
        <div className="mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedLayer("all")}
            className={`rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-all cursor-pointer ${
              selectedLayer === "all"
                ? "bg-[#00FFC6] font-semibold text-[#080B12]"
                : "border border-white/10 bg-[#101722] text-[#A6B0BD] hover:border-[#46D1BF]/50 hover:text-[#F5F7FA]"
            }`}
          >
            All Layers
          </button>
          {TECH_ECOSYSTEM.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => setSelectedLayer(group.id)}
              className={`rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-all cursor-pointer ${
                selectedLayer === group.id
                  ? "bg-[#00FFC6] font-semibold text-[#080B12]"
                  : "border border-white/10 bg-[#101722] text-[#A6B0BD] hover:border-[#46D1BF]/50 hover:text-[#F5F7FA]"
              }`}
            >
              {group.layer}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {visibleGroups.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="rounded-3xl border border-white/[0.08] bg-[#101722]/65 p-7 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                <h3 className="font-display text-2xl font-semibold text-[#F5F7FA]">
                  {group.layer}
                </h3>
                <span className="font-mono text-[10px] text-[#46D1BF]">
                  {group.items.length} tools
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-[#A6B0BD]">{group.description}</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {group.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="rounded-xl border border-white/[0.07] bg-[#080B12]/75 px-4 py-3 transition-colors hover:border-[#46D1BF]/40"
                  >
                    <p className="font-display text-sm font-semibold text-[#F5F7FA]">{tech.name}</p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-[#A6B0BD]/75">
                      Used in: {tech.usedIn.join(", ")}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 09 — About Preview                                                 */
/* -------------------------------------------------------------------------- */

function AboutPreviewSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#101722]/40 py-24 md:py-32">
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#1A0285]/35 blur-[130px]" />

      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
          >
            <Eyebrow index="07">About The Velnix</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,3.9rem)] font-semibold leading-[1.0] tracking-[-0.04em] text-[#F5F7FA]">
              A small team.{" "}
              <span className="block text-[#46D1BF]">
                A serious approach to building technology.
              </span>
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-[#A6B0BD] sm:text-base">
              Founded on{" "}
              <strong className="font-semibold text-[#F5F7FA]">{COMPANY_INFO.founded}</strong>,{" "}
              {COMPANY_INFO.name} focuses on turning complex product goals into practical, scalable
              software. Guided by our mission—
              <em className="text-[#F5F7FA]">"{COMPANY_INFO.tagline}"</em>—our four founders work
              directly across strategy, design, mobile, backend systems, and applied AI.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#00FFC6] px-6 text-sm font-semibold text-[#080B12] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#46D1BF]"
              >
                <span>About The Velnix</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6B0BD]">
                Anand, Gujarat &bull; Working Globally
              </span>
            </div>
          </motion.div>

          {/* Compact Editorial Leadership Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {FOUNDERS.map((founder, idx) => (
              <motion.div
                key={founder.name}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#0C111B]/95 p-5 transition-colors hover:border-[#46D1BF]/40"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[#1A0285]/60 to-[#1F727E]/40 font-accent text-2xl italic text-[#00FFC6]">
                  {founder.mark}
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#46D1BF]">
                    {founder.role}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F7FA]">
                    {founder.name}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 10 — Insights / Blog                                               */
/* -------------------------------------------------------------------------- */

function InsightsSection() {
  const reduce = useReducedMotion();
  const featuredArticles = BLOG_POSTS.slice(0, 3);

  return (
    <section className="relative border-b border-white/[0.08] py-24 md:py-32">
      <Container>
        <SectionIntro
          index="08"
          eyebrow="Insights & Field Notes"
          titleText="Ideas worth thinking about."
          body="Practical engineering and product strategy notes written from direct experience building and shipping software."
          action={
            <Link
              to="/blog"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#00FFC6] transition-colors hover:text-[#46D1BF]"
            >
              <span>Read all articles</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          }
        />

        {/* Distinct Editorial Publication Layout */}
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {featuredArticles.map((post, idx) => (
            <motion.article
              key={post.slug}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className="group py-8 transition-colors hover:bg-[#101722]/35 sm:px-6"
            >
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="grid items-start gap-6 md:grid-cols-[0.9fr_1.5fr_auto]"
              >
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#46D1BF]">
                    {post.tag}
                  </span>
                  <span className="font-mono text-[11px] text-[#A6B0BD]/75">
                    {post.date} &bull; {post.read}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-semibold leading-snug tracking-tight text-[#F5F7FA] transition-colors group-hover:text-[#00FFC6] sm:text-3xl">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 max-w-2xl text-sm leading-7 text-[#A6B0BD]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-start md:justify-end">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#101722] px-4 py-2 text-xs font-semibold text-[#F5F7FA] transition-all group-hover:border-[#00FFC6] group-hover:text-[#00FFC6]">
                    <span>Read article</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* FAQ Section before Final CTA                                               */
/* -------------------------------------------------------------------------- */

function FaqSection() {
  return (
    <section className="relative bg-[#101722]/30 py-24 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <Eyebrow index="09">Before We Start</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.035em] text-[#F5F7FA] md:text-5xl">
              Straight answers.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#A6B0BD]">
              Everything you need to know about scoping, IP ownership, communication cadence, and
              post-launch handover.
            </p>
          </div>

          <Accordion
            type="single"
            collapsible
            defaultValue="faq-0"
            className="border-t border-white/[0.08]"
          >
            {FAQS.map(([question, answer], idx) => (
              <AccordionItem
                key={question}
                value={`faq-${idx}`}
                className="border-b border-white/[0.08]"
              >
                <AccordionTrigger className="group flex w-full items-center justify-between gap-6 py-5 text-left font-display text-lg font-semibold tracking-[-0.02em] text-[#F5F7FA] transition-colors hover:text-[#00FFC6] sm:text-xl [&[data-state=open]]:text-[#00FFC6] [&>svg]:hidden cursor-pointer">
                  <span>{question}</span>
                  <span
                    aria-hidden="true"
                    className="relative flex h-5 w-5 shrink-0 items-center justify-center"
                  >
                    <span className="absolute h-px w-4 bg-[#46D1BF]" />
                    <span className="absolute h-4 w-px bg-[#46D1BF] transition-transform duration-300 group-data-[state=open]:scale-y-0" />
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pr-8 text-sm leading-7 text-[#A6B0BD] sm:text-[15px]">
                  {answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
    </section>
  );
}
