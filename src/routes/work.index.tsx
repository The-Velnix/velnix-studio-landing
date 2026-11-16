import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";
import { FinalCtaSection } from "@/components/final-cta";
import { ProjectMockup } from "@/components/project-mockups";
import { Eyebrow } from "@/components/section";
import { Container, SiteFooter, SiteHeader } from "@/components/site-shell";
import { CASE_STUDIES } from "@/lib/velnix-data";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work & Portfolio | The Velnix" },
      {
        name: "description",
        content:
          "Explore products engineered by The Velnix across AI developer tools, infrastructure databases, mobile SMB workspaces, documentation engines, and fintech sandboxes.",
      },
    ],
  }),
  component: WorkPage,
});

const filters = [
  { id: "all", label: "All Projects" },
  { id: "ai-dev", label: "AI & Dev Tools" },
  { id: "mobile", label: "Mobile" },
  { id: "infra", label: "Infrastructure" },
  { id: "fintech", label: "Fintech" },
] as const;

function WorkPage() {
  const reduce = useReducedMotion();
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const filteredCases =
    selectedFilter === "all"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.filterGroup === selectedFilter);

  return (
    <main className="min-h-screen bg-[#080B12] text-[#F5F7FA]">
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.08] pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-55 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        <div className="pointer-events-none absolute left-1/4 top-0 h-80 w-80 rounded-full bg-[#1A0285]/45 blur-[130px]" />

        <Container className="relative z-10">
          <div className="max-w-4xl">
            <Eyebrow index="Portfolio">Selected Product Work</Eyebrow>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-display text-[clamp(2.7rem,6.4vw,5.5rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-[#F5F7FA]"
            >
              Ideas become products.{" "}
              <span className="block text-[#46D1BF]">Products become impact.</span>
            </motion.h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#A6B0BD] sm:text-lg">
              A closer look at the technical challenges, architecture choices, and real interfaces
              we designed and engineered across AI, developer tools, infrastructure, mobile, and
              fintech.
            </p>
          </div>
        </Container>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-[64px] z-30 border-b border-white/[0.08] bg-[#080B12]/88 py-4 backdrop-blur-xl">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {filters.map((f) => {
                const active = selectedFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSelectedFilter(f.id)}
                    className={`rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-all cursor-pointer ${
                      active
                        ? "bg-[#00FFC6] font-semibold text-[#080B12]"
                        : "border border-white/10 bg-[#101722] text-[#A6B0BD] hover:border-[#46D1BF]/50 hover:text-[#F5F7FA]"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6B0BD]/70">
              Showing {filteredCases.length} of {CASE_STUDIES.length} case studies
            </span>
          </div>
        </Container>
      </section>

      {/* Alternating Case Studies Showcase */}
      <section className="py-20 md:py-28">
        <Container>
          <motion.div layout className="space-y-12">
            <AnimatePresence mode="popLayout">
              {filteredCases.map((project, index) => {
                const reverse = index % 2 === 1;
                return (
                  <motion.article
                    layout
                    key={project.id}
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#101722]/60 p-6 transition-colors hover:border-[#46D1BF]/40 sm:p-10"
                  >
                    <div
                      className={`grid items-center gap-10 lg:grid-cols-2 ${
                        reverse ? "lg:[&>*:first-child]:order-2" : ""
                      }`}
                    >
                      {/* Project Visual Preview */}
                      <div>
                        <ProjectMockup project={project} />
                      </div>

                      {/* Case Content */}
                      <div className="space-y-6">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#46D1BF]">
                            Case 0{index + 1} / {project.category}
                          </span>
                          <span className="font-accent text-2xl italic text-white/30">
                            {project.mark}
                          </span>
                        </div>

                        <div>
                          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl">
                            <Link
                              to="/work/$id"
                              params={{ id: project.id }}
                              className="transition-colors hover:text-[#00FFC6]"
                            >
                              {project.name}
                            </Link>
                          </h2>
                          <p className="mt-2 text-base font-medium text-[#46D1BF]">
                            {project.tagline}
                          </p>
                          <p className="mt-3 text-sm leading-7 text-[#A6B0BD]">
                            {project.description}
                          </p>
                        </div>

                        <div className="grid gap-5 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
                          <div>
                            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A6B0BD]/70">
                              The Challenge
                            </p>
                            <p className="mt-2 text-xs leading-6 text-[#A6B0BD]">
                              {project.challenge}
                            </p>
                          </div>
                          <div>
                            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A6B0BD]/70">
                              Our Solution
                            </p>
                            <p className="mt-2 text-xs leading-6 text-[#A6B0BD]">
                              {project.solution}
                            </p>
                          </div>
                        </div>

                        <div className="border-t border-white/[0.08] pt-5">
                          <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[#A6B0BD]/70">
                            What We Shipped
                          </p>
                          <div className="grid gap-2 sm:grid-cols-2">
                            {project.shipped.map((item) => (
                              <div
                                key={item}
                                className="flex items-start gap-2 text-xs text-[#F5F7FA]/90"
                              >
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00FFC6]" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                          <div className="flex flex-wrap gap-1.5">
                            {project.tech.map((t) => (
                              <span
                                key={t}
                                className="rounded-full border border-white/10 bg-[#080B12] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#A6B0BD]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>

                          <Link
                            to="/work/$id"
                            params={{ id: project.id }}
                            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#00FFC6] px-5 text-xs font-semibold text-[#080B12] transition-all hover:-translate-y-0.5 hover:bg-[#46D1BF]"
                          >
                            <span>View Case Study</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </Container>
      </section>

      <FinalCtaSection />
      <SiteFooter />
    </main>
  );
}
