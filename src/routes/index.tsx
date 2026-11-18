import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { useState } from "react";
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
      { title: "Velnix — Engineering what's next" },
      {
        name: "description",
        content:
          "We design, engineer and ship web platforms, mobile apps, Go infrastructure and grounded AI with direct founder ownership.",
      },
      { property: "og:title", content: "Velnix — Engineering what's next" },
      {
        property: "og:description",
        content:
          "We design, engineer and ship web platforms, mobile apps, Go infrastructure and grounded AI.",
      },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <main className="min-h-screen bg-[#F3F0E8] text-[#242522]">
      <SiteHeader />
      <HeroSection />
      <SelectedWorkSection />
      <CapabilitiesSection />
      <AboutSection />
      <ProcessSection />
      <WhyVelnixSection />
      <InsightsAndFaqSection />
      <FinalCtaSection />
      <SiteFooter />
    </main>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 01 — Sunlit Studio Scene Hero + Workbench Rising From Bottom       */
/* -------------------------------------------------------------------------- */

function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[#242522]/[0.08] bg-[#F3F0E8] pt-24 pb-16 md:pt-28 md:pb-24">
      {/* Studio Scene Artwork on Right Third with Calm Soft Blend */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/hero-studio-scene.png"
          alt="Sunlit modernist studio courtyard with forest-green timber louvers and a terracotta vessel on travertine stone"
          width={1376}
          height={768}
          fetchPriority="high"
          className="h-full w-full object-cover object-right opacity-90 [mask-image:linear-gradient(to_left,rgba(0,0,0,0.95)_32%,rgba(0,0,0,0.45)_62%,transparent_88%)]"
        />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#F3F0E8] via-[#F3F0E8]/80 to-transparent" />
      </div>

      <Container className="relative z-10">
        {/* Headline Composition Over Calm Space */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="pt-4 md:pt-8 max-w-2xl"
        >
          <p className="font-mono text-[12px] text-[#74766E]">
            Software studio &middot; Anand, Gujarat &middot; Est. 2026
          </p>

          <h1 className="mt-4 font-display text-[40px] font-medium leading-[1.03] tracking-[-0.03em] text-[#242522] sm:text-[64px]">
            {COMPANY_INFO.heroHeadline.line1}{" "}
            <span className="font-accent font-normal text-[#172B25]">
              {COMPANY_INFO.heroHeadline.line2}
            </span>
          </h1>

          <p className="mt-5 max-w-[36rem] text-[18px] leading-[28px] text-[#52544E] sm:text-[20px] sm:leading-[30px]">
            {COMPANY_INFO.heroSubtext}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex h-12 items-center gap-2 rounded-[8px] bg-[#C66B45] px-5 text-sm font-medium text-[#FAF8F3] transition-colors duration-150 hover:bg-[#B05A36]"
            >
              <span>Start a project</span>
              <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
            </Link>

            <Link
              to="/work"
              className="inline-flex h-12 items-center gap-2 rounded-[8px] border border-[#242522]/[0.14] bg-[#FAF8F3] px-5 text-sm font-medium text-[#242522] transition-colors duration-150 hover:bg-[#EAE5D9]"
            >
              <span>Explore selected work</span>
              <ChevronRight strokeWidth={1.5} className="h-4 w-4 text-[#74766E]" />
            </Link>
          </div>
        </motion.div>

        {/* Product View Rising From Lower Hero */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 md:mt-14"
        >
          <HeroVisual />
        </motion.div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 02 — Selected Work                                                 */
/* -------------------------------------------------------------------------- */

function SelectedWorkSection() {
  const [codedog, veddb, biznest, inboxfm, doxify, fakepe] = CASE_STUDIES;

  return (
    <section id="work" className="border-b border-[#242522]/[0.08] bg-[#F3F0E8] py-20 md:py-28">
      <Container>
        <SectionIntro
          index="01"
          eyebrow="Selected work"
          titleText="Software built for concrete operational problems"
          body="Six shipped products and developer platforms across AI security reviews, in-memory telemetry databases, SMB mobile workspaces, and payment gateways."
          action={
            <Link
              to="/work"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#172B25] transition-colors duration-150 hover:text-[#C66B45]"
            >
              <span>View all case studies</span>
              <ArrowUpRight
                strokeWidth={1.5}
                className="h-4 w-4 text-[#74766E] transition-colors group-hover:text-[#C66B45]"
              />
            </Link>
          }
        />

        {/* Spread 01 — Flagship CodeDog */}
        <article className="rounded-[18px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6 sm:p-10">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="flex flex-wrap items-center gap-3 border-b border-[#242522]/[0.08] pb-4 font-mono text-[12px] text-[#74766E]">
                <span className="rounded-[4px] bg-[#C66B45]/[0.12] px-2.5 py-0.5 text-[#C66B45]">
                  Case 01 &middot; Flagship
                </span>
                <span>{codedog.category}</span>
              </div>

              <h3 className="mt-6 font-display text-3xl font-medium tracking-[-0.025em] text-[#242522] sm:text-4xl">
                {codedog.name}
              </h3>

              <p className="mt-2.5 text-base font-medium text-[#172B25]">{codedog.tagline}</p>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#52544E] sm:text-[15px]">
                {codedog.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {codedog.tech.map((t) => (
                  <span key={t} className="velnix-keycap">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/work/$id"
                  params={{ id: codedog.id }}
                  className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-[#172B25] px-5 text-sm font-medium text-[#F3F0E8] transition-colors duration-150 hover:bg-[#C66B45]"
                >
                  <span>Read case study</span>
                  <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div>
              <ProjectMockup project={codedog} />
            </div>
          </div>
        </article>

        {/* Spread 02 & 03 — Asymmetric 7 / 5 Pair */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <article className="flex flex-col justify-between rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between border-b border-[#242522]/[0.08] pb-3 font-mono text-[12px] text-[#74766E]">
                <span>Case 02 &middot; {veddb.category}</span>
                <span>{veddb.mark}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.02em] text-[#242522] sm:text-3xl">
                <Link
                  to="/work/$id"
                  params={{ id: veddb.id }}
                  className="transition-colors duration-150 hover:text-[#C66B45]"
                >
                  {veddb.name}
                </Link>
              </h3>
              <p className="mt-2.5 text-sm leading-7 text-[#52544E]">{veddb.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {veddb.tech.map((t) => (
                  <span key={t} className="velnix-keycap">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <ProjectMockup project={veddb} compact />
              <Link
                to="/work/$id"
                params={{ id: veddb.id }}
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#172B25] hover:text-[#C66B45]"
              >
                <span>View case study</span>
                <ArrowUpRight
                  strokeWidth={1.5}
                  className="h-4 w-4 text-[#74766E] group-hover:text-[#C66B45]"
                />
              </Link>
            </div>
          </article>

          <article className="flex flex-col justify-between rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-[#242522]/[0.08] pb-3 font-mono text-[12px] text-[#74766E]">
                <span>Case 03 &middot; {biznest.category}</span>
                <span>{biznest.mark}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.02em] text-[#242522] sm:text-3xl">
                <Link
                  to="/work/$id"
                  params={{ id: biznest.id }}
                  className="transition-colors duration-150 hover:text-[#C66B45]"
                >
                  {biznest.name}
                </Link>
              </h3>
              <p className="mt-2 text-sm font-medium text-[#172B25]">{biznest.tagline}</p>
              <p className="mt-2.5 text-sm leading-7 text-[#52544E]">{biznest.challenge}</p>
            </div>

            <div className="mt-6 space-y-4">
              <ProjectMockup project={biznest} compact />
              <Link
                to="/work/$id"
                params={{ id: biznest.id }}
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#172B25] hover:text-[#C66B45]"
              >
                <span>View case study</span>
                <ArrowUpRight
                  strokeWidth={1.5}
                  className="h-4 w-4 text-[#74766E] group-hover:text-[#C66B45]"
                />
              </Link>
            </div>
          </article>
        </div>

        {/* Spread 04 — Deep Forest Green Dark Band (InboxFM) */}
        <article className="mt-6 rounded-[18px] border border-[#242522]/[0.12] bg-[#172B25] p-6 text-[#F3F0E8] sm:p-10">
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <ProjectMockup project={inboxfm} compact tone="dark" />
            </div>

            <div>
              <div className="flex items-center justify-between border-b border-[#F3F0E8]/[0.08] pb-4 font-mono text-[12px] text-[#B4B8A3]">
                <span className="text-[#C66B45]">Case 04 &middot; {inboxfm.category}</span>
                <span>{inboxfm.mark}</span>
              </div>

              <h3 className="mt-6 font-display text-3xl font-medium tracking-[-0.025em] text-[#F3F0E8]">
                {inboxfm.name}
              </h3>

              <p className="mt-2 text-base text-[#B4B8A3]">{inboxfm.tagline}</p>

              <p className="mt-4 text-sm leading-7 text-[#B4B8A3] sm:text-[15px]">
                {inboxfm.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {inboxfm.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-[6px] border border-[#F3F0E8]/[0.12] bg-[#11211C] px-2.5 py-1 font-mono text-[12px] text-[#F3F0E8]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/work/$id"
                  params={{ id: inboxfm.id }}
                  className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-[#C66B45] px-5 text-sm font-medium text-[#FAF8F3] transition-colors duration-150 hover:bg-[#B05A36]"
                >
                  <span>Read case study</span>
                  <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Spread 05 & 06 — Asymmetric 5 / 7 Pair */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <article className="flex flex-col justify-between rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-[#242522]/[0.08] pb-3 font-mono text-[12px] text-[#74766E]">
                <span>Case 05 &middot; {doxify.category}</span>
                <span>{doxify.mark}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.02em] text-[#242522] sm:text-3xl">
                <Link
                  to="/work/$id"
                  params={{ id: doxify.id }}
                  className="transition-colors duration-150 hover:text-[#C66B45]"
                >
                  {doxify.name}
                </Link>
              </h3>
              <p className="mt-2.5 text-sm leading-7 text-[#52544E]">{doxify.tagline}</p>
            </div>

            <div className="mt-6 space-y-4">
              <ProjectMockup project={doxify} compact />
              <Link
                to="/work/$id"
                params={{ id: doxify.id }}
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#172B25] hover:text-[#C66B45]"
              >
                <span>View case study</span>
                <ArrowUpRight
                  strokeWidth={1.5}
                  className="h-4 w-4 text-[#74766E] group-hover:text-[#C66B45]"
                />
              </Link>
            </div>
          </article>

          <article className="flex flex-col justify-between rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between border-b border-[#242522]/[0.08] pb-3 font-mono text-[12px] text-[#74766E]">
                <span>Case 06 &middot; {fakepe.category}</span>
                <span>{fakepe.mark}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.02em] text-[#242522] sm:text-3xl">
                <Link
                  to="/work/$id"
                  params={{ id: fakepe.id }}
                  className="transition-colors duration-150 hover:text-[#C66B45]"
                >
                  {fakepe.name}
                </Link>
              </h3>
              <p className="mt-2.5 text-sm leading-7 text-[#52544E]">{fakepe.description}</p>
            </div>

            <div className="mt-6 space-y-4">
              <ProjectMockup project={fakepe} compact />
              <Link
                to="/work/$id"
                params={{ id: fakepe.id }}
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#172B25] hover:text-[#C66B45]"
              >
                <span>View case study</span>
                <ArrowUpRight
                  strokeWidth={1.5}
                  className="h-4 w-4 text-[#74766E] group-hover:text-[#C66B45]"
                />
              </Link>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 03 — Capabilities & Engagement Models (Deep Forest Green)          */
/* -------------------------------------------------------------------------- */

function CapabilitiesSection() {
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id);
  const activeCapability = CAPABILITIES.find((c) => c.id === activeId) ?? CAPABILITIES[0];

  return (
    <section
      id="services"
      className="border-b border-[#242522]/[0.08] bg-[#172B25] py-20 text-[#F3F0E8] md:py-28"
    >
      <Container>
        <SectionIntro
          index="02"
          tone="dark"
          eyebrow="Capabilities & disciplines"
          titleText="Nine core disciplines, one studio"
          body="Select a discipline from the index to inspect deliverables, engineering scope, and core tools."
          action={
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#F3F0E8] hover:text-[#C66B45]"
            >
              <span>Open complete services directory</span>
              <ArrowUpRight
                strokeWidth={1.5}
                className="h-4 w-4 text-[#B4B8A3] group-hover:text-[#C66B45]"
              />
            </Link>
          }
        />

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          {/* Interactive Index List */}
          <div className="divide-y divide-[#F3F0E8]/[0.08] overflow-hidden rounded-[14px] border border-[#F3F0E8]/[0.1] bg-[#11211C]">
            {CAPABILITIES.map((cap) => {
              const selected = cap.id === activeCapability.id;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveId(cap.id)}
                  onMouseEnter={() => setActiveId(cap.id)}
                  className={`group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors duration-150 ${
                    selected
                      ? "bg-[#FAF8F3] text-[#242522]"
                      : "text-[#F3F0E8] hover:bg-[#F3F0E8]/[0.04]"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span
                      className={`font-mono text-[12px] tabular-nums ${
                        selected ? "font-medium text-[#C66B45]" : "text-[#B4B8A3]"
                      }`}
                    >
                      {cap.id}
                    </span>
                    <span className="truncate font-display text-lg font-medium tracking-[-0.01em]">
                      {cap.title}
                    </span>
                  </div>
                  <ChevronRight
                    strokeWidth={1.5}
                    className={`h-4 w-4 shrink-0 ${
                      selected ? "text-[#C66B45]" : "text-[#B4B8A3]/60 group-hover:text-[#F3F0E8]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Warm Ivory Specification Panel */}
          <div className="lg:sticky lg:top-24">
            <div className="rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6 text-[#242522] shadow-[0_8px_24px_rgba(0,0,0,0.08)] sm:p-8">
              <div className="flex items-center justify-between border-b border-[#242522]/[0.08] pb-4 font-mono text-[12px] text-[#74766E]">
                <span className="tabular-nums text-[#C66B45]">
                  Discipline {activeCapability.id} of 09
                </span>
                <span>{activeCapability.shortTitle}</span>
              </div>

              <h3 className="mt-5 font-display text-3xl font-medium tracking-[-0.025em] text-[#242522]">
                {activeCapability.title}
              </h3>

              <p className="mt-2 text-base font-medium text-[#172B25]">
                {activeCapability.summary}
              </p>

              <p className="mt-3 text-[15px] leading-7 text-[#52544E]">
                {activeCapability.description}
              </p>

              <div className="mt-6 border-t border-[#242522]/[0.08] pt-6">
                <p className="font-mono text-[12px] text-[#74766E]">Core deliverables</p>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {activeCapability.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-5 text-[#242522]"
                    >
                      <Check strokeWidth={1.5} className="mt-0.5 h-4 w-4 shrink-0 text-[#C66B45]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeCapability.labels.map((label) => (
                  <span key={label} className="velnix-keycap">
                    {label}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#242522]/[0.08] pt-6">
                <a
                  href={`/services#${activeCapability.slug}`}
                  className="group inline-flex items-center gap-2 text-sm font-medium text-[#172B25] hover:text-[#C66B45]"
                >
                  <span>Explore {activeCapability.title}</span>
                  <ArrowUpRight
                    strokeWidth={1.5}
                    className="h-4 w-4 text-[#74766E] group-hover:text-[#C66B45]"
                  />
                </a>
                <Link to="/contact" className="text-sm font-medium text-[#C66B45] hover:underline">
                  Scope a build &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Engagement Models */}
        <div className="mt-16">
          <div className="mb-6 flex items-center justify-between border-b border-[#F3F0E8]/[0.08] pb-3 font-mono text-[12px] text-[#B4B8A3]">
            <span>Engagement structures</span>
            <Link to="/services" className="text-[#F3F0E8] hover:text-[#C66B45]">
              Compare models &rarr;
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.n}
                className="flex flex-col justify-between rounded-[14px] border border-[#F3F0E8]/[0.1] bg-[#11211C] p-6"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[12px] tabular-nums">
                    <span className="text-[#C66B45]">{model.n}</span>
                    <span className="text-[#B4B8A3]">{model.time}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-medium text-[#F3F0E8]">
                    {model.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-[#B4B8A3]">{model.text}</p>
                </div>
                <ul className="mt-5 space-y-2 border-t border-[#F3F0E8]/[0.08] pt-4">
                  {model.includes.map((inc) => (
                    <li key={inc} className="flex items-center gap-2 text-xs text-[#F3F0E8]/90">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C66B45]" />
                      {inc}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 04 — About Velnix                                                  */
/* -------------------------------------------------------------------------- */

function AboutSection() {
  return (
    <section className="border-b border-[#242522]/[0.08] bg-[#F3F0E8] py-20 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <Eyebrow index="03">About Velnix</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#242522]">
              A focused engineering studio built around software that endures
            </h2>

            <p className="mt-6 max-w-xl text-base leading-7 text-[#52544E]">
              Founded on{" "}
              <strong className="font-medium text-[#242522]">{COMPANY_INFO.founded}</strong>,{" "}
              {COMPANY_INFO.legalName} bridges business thinking, architectural clarity, and
              hands-on delivery. Guided by our mission to build scalable IT solutions for tomorrow,
              our four founders stay directly engaged across strategy, design, mobile, systems, and
              applied AI.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex h-11 items-center gap-2 rounded-[8px] bg-[#172B25] px-5 text-sm font-medium text-[#F3F0E8] transition-colors duration-150 hover:bg-[#C66B45]"
              >
                <span>Read our story</span>
                <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
              </Link>
              <span className="font-mono text-[12px] tabular-nums text-[#74766E]">
                3 clients served &middot; Australia &amp; India
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3]">
            <div className="flex items-center justify-between border-b border-[#242522]/[0.08] bg-[#EAE5D9] px-6 py-3.5 font-mono text-[12px] text-[#242522]">
              <span>Founding principals</span>
              <span className="tabular-nums text-[#C66B45]">04</span>
            </div>
            <div className="grid divide-y divide-[#242522]/[0.08] sm:grid-cols-2 sm:divide-x">
              {FOUNDERS.map((founder, idx) => (
                <div key={founder.name} className="flex items-center gap-4 p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] bg-[#172B25] font-display text-lg font-medium text-[#F3F0E8]">
                    {founder.mark}
                  </div>
                  <div>
                    <p className="font-mono text-[12px] tabular-nums text-[#74766E]">
                      0{idx + 1} &middot; {founder.role}
                    </p>
                    <h3 className="mt-0.5 font-display text-lg font-medium text-[#242522]">
                      {founder.name}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 05 — Process / How We Work                                         */
/* -------------------------------------------------------------------------- */

function ProcessSection() {
  return (
    <section id="process" className="border-b border-[#242522]/[0.08] bg-[#EAE5D9] py-20 md:py-28">
      <Container>
        <SectionIntro
          index="04"
          eyebrow="How we work"
          titleText="From first discovery to production stability"
          body="Five structured phases eliminate black-box ambiguity and keep working software in your hands every week."
          action={
            <Link
              to="/process"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#172B25] hover:text-[#C66B45]"
            >
              <span>Inspect detailed process stages</span>
              <ArrowUpRight
                strokeWidth={1.5}
                className="h-4 w-4 text-[#74766E] group-hover:text-[#C66B45]"
              />
            </Link>
          }
        />

        <div className="divide-y divide-[#242522]/[0.08] overflow-hidden rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3]">
          {PROCESS_STAGES.map((stage) => (
            <article
              key={stage.id}
              className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.3fr_0.9fr_0.8fr] lg:items-center"
            >
              <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-1">
                <span className="font-mono text-base font-medium tabular-nums text-[#C66B45]">
                  {stage.id}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-medium text-[#242522]">
                    {stage.phase}
                  </h3>
                  <p className="font-mono text-[12px] text-[#74766E]">{stage.label}</p>
                </div>
              </div>

              <div className="lg:border-l lg:border-[#242522]/[0.08] lg:pl-8">
                <h4 className="font-display text-xl font-medium text-[#172B25]">{stage.title}</h4>
                <p className="mt-2 text-sm leading-7 text-[#52544E]">{stage.detail}</p>
              </div>

              <div className="lg:border-l lg:border-[#242522]/[0.08] lg:pl-8">
                <p className="mb-2.5 font-mono text-[12px] text-[#74766E]">Phase deliverables</p>
                <div className="flex flex-wrap gap-2">
                  {stage.outputs.map((out) => (
                    <span key={out} className="velnix-keycap">
                      {out}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 06 — Why Velnix & Technology Ecosystem                             */
/* -------------------------------------------------------------------------- */

function WhyVelnixSection() {
  const [selectedLayer, setSelectedLayer] = useState<string>("all");

  const visibleGroups =
    selectedLayer === "all"
      ? TECH_ECOSYSTEM
      : TECH_ECOSYSTEM.filter((group) => group.id === selectedLayer);

  return (
    <section className="border-b border-[#242522]/[0.08] bg-[#F3F0E8] py-20 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <Eyebrow index="05">Why Velnix</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#242522]">
              Great products need more than great code
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-[#52544E]">
              Dependable engineering starts with understanding business tradeoffs, respecting the
              people who maintain the system tomorrow, and communicating clearly every week.
            </p>
            <div className="mt-8 rounded-[14px] border border-[#242522]/[0.08] bg-[#172B25] p-6 text-[#F3F0E8]">
              <p className="font-mono text-[12px] text-[#C66B45]">Engagement standard</p>
              <p className="mt-2 text-sm leading-6 text-[#B4B8A3]">
                Your IP and repository belong to you from commit one. Weekly working builds ensure
                surprises are solved before production.
              </p>
            </div>
          </div>

          <div className="grid overflow-hidden rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] sm:grid-cols-2">
            {OPERATING_PRINCIPLES.map((principle) => (
              <article
                key={principle.n}
                className="flex flex-col justify-between border-b border-[#242522]/[0.08] p-6 sm:odd:border-r"
              >
                <span className="font-mono text-[12px] font-medium tabular-nums text-[#C66B45]">
                  {principle.n}
                </span>
                <div className="mt-6">
                  <h3 className="font-display text-xl font-medium text-[#242522]">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-[#52544E]">{principle.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Verified Stack Filterable Ledger */}
        <div className="mt-20 border-t border-[#242522]/[0.08] pt-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow>Verified stack</Eyebrow>
              <h3 className="mt-3 font-display text-3xl font-medium tracking-[-0.02em] text-[#242522]">
                Tools chosen for longevity, not novelty
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedLayer("all")}
                className={`cursor-pointer rounded-[8px] border px-3.5 py-2 font-mono text-[12px] transition-colors duration-150 ${
                  selectedLayer === "all"
                    ? "border-[#172B25] bg-[#172B25] text-[#F3F0E8]"
                    : "border-[#242522]/[0.12] bg-[#FAF8F3] text-[#52544E] hover:border-[#C66B45] hover:text-[#242522]"
                }`}
              >
                All layers
              </button>
              {TECH_ECOSYSTEM.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedLayer(group.id)}
                  className={`cursor-pointer rounded-[8px] border px-3.5 py-2 font-mono text-[12px] transition-colors duration-150 ${
                    selectedLayer === group.id
                      ? "border-[#172B25] bg-[#172B25] text-[#F3F0E8]"
                      : "border-[#242522]/[0.12] bg-[#FAF8F3] text-[#52544E] hover:border-[#C66B45] hover:text-[#242522]"
                  }`}
                >
                  {group.layer}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {visibleGroups.map((group) => (
              <div
                key={group.id}
                className="rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6"
              >
                <div className="flex items-center justify-between border-b border-[#242522]/[0.08] pb-3.5">
                  <h4 className="font-display text-xl font-medium text-[#242522]">{group.layer}</h4>
                  <span className="font-mono text-[12px] tabular-nums text-[#C66B45]">
                    {group.items.length} tools
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-[#52544E]">{group.description}</p>
                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {group.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="rounded-[8px] border border-[#242522]/[0.08] bg-[#F3F0E8] p-3"
                    >
                      <p className="font-display text-sm font-medium text-[#242522]">{tech.name}</p>
                      <p className="mt-1 font-mono text-[11px] text-[#74766E]">
                        In: {tech.usedIn.join(", ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Section 07 — Insights & FAQ                                                */
/* -------------------------------------------------------------------------- */

function InsightsAndFaqSection() {
  const featuredArticles = BLOG_POSTS.slice(0, 3);

  return (
    <section className="bg-[#FAF8F3] py-20 md:py-28">
      <Container>
        <SectionIntro
          index="06"
          eyebrow="Insights & perspectives"
          titleText="Field notes from building production software"
          body="Practical engineering notes on AI reliability, MVP scoping, architecture choices, and technical leadership."
          action={
            <Link
              to="/blog"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#172B25] hover:text-[#C66B45]"
            >
              <span>Read all insights</span>
              <ArrowUpRight
                strokeWidth={1.5}
                className="h-4 w-4 text-[#74766E] group-hover:text-[#C66B45]"
              />
            </Link>
          }
        />

        <div className="divide-y divide-[#242522]/[0.08] border-b border-[#242522]/[0.08]">
          {featuredArticles.map((post) => (
            <article
              key={post.slug}
              className="group py-6 transition-colors duration-150 hover:bg-[#F3F0E8]/60"
            >
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="grid items-start gap-6 md:grid-cols-[0.8fr_1.6fr_auto]"
              >
                <div className="flex flex-col gap-1 font-mono text-[12px]">
                  <span className="text-[#C66B45]">{post.tag}</span>
                  <span className="tabular-nums text-[#74766E]">
                    {post.date} &middot; {post.read}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-medium leading-snug tracking-[-0.02em] text-[#242522] transition-colors duration-150 group-hover:text-[#172B25]">
                    {post.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52544E]">{post.excerpt}</p>
                </div>

                <div className="flex items-center md:justify-end">
                  <span className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[#242522]/[0.12] bg-[#F3F0E8] px-4 text-xs font-medium text-[#242522] transition-colors duration-150 group-hover:border-[#C66B45] group-hover:bg-[#C66B45] group-hover:text-[#FAF8F3]">
                    <span>Read article</span>
                    <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* Common Questions */}
        <div className="mt-20 grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <Eyebrow index="07">Questions</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-[#242522] md:text-4xl">
              Direct answers
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-7 text-[#52544E]">
              Key details on scoping, intellectual property, team integration, and post-launch
              support.
            </p>
          </div>

          <Accordion
            type="single"
            collapsible
            defaultValue="faq-0"
            className="border-t border-[#242522]/[0.08]"
          >
            {FAQS.map(([question, answer], idx) => (
              <AccordionItem
                key={question}
                value={`faq-${idx}`}
                className="border-b border-[#242522]/[0.08]"
              >
                <AccordionTrigger className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left font-display text-lg font-medium tracking-[-0.01em] text-[#242522] transition-colors duration-150 hover:text-[#C66B45] sm:text-xl [&[data-state=open]]:text-[#172B25] [&>svg]:hidden">
                  <span>{question}</span>
                  <span
                    aria-hidden="true"
                    className="relative flex h-5 w-5 shrink-0 items-center justify-center"
                  >
                    <span className="absolute h-px w-4 bg-[#C66B45]" />
                    <span className="absolute h-4 w-px bg-[#C66B45] transition-transform duration-150 group-data-[state=open]:scale-y-0" />
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pr-8 text-sm leading-7 text-[#52544E] sm:text-[15px]">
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
