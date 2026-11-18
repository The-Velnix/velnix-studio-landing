import { createFileRoute, Link } from "@tanstack/react-router";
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
      { title: "Work & portfolio | Velnix" },
      {
        name: "description",
        content:
          "Explore products engineered by Velnix across AI developer tools, infrastructure databases, mobile SMB workspaces, documentation engines, and fintech sandboxes.",
      },
    ],
  }),
  component: WorkPage,
});

const filters = [
  { id: "all", label: "All projects" },
  { id: "ai-dev", label: "AI & dev tools" },
  { id: "mobile", label: "Mobile" },
  { id: "infra", label: "Infrastructure" },
  { id: "fintech", label: "Fintech" },
] as const;

function WorkPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const filteredCases =
    selectedFilter === "all"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.filterGroup === selectedFilter);

  return (
    <main className="min-h-screen bg-[#F3F0E8] text-[#242522]">
      <SiteHeader />

      {/* Hero */}
      <section className="border-b border-[#242522]/[0.08] bg-[#F3F0E8] pt-32 pb-16 md:pt-36 md:pb-24">
        <Container>
          <div className="max-w-4xl">
            <Eyebrow index="Portfolio">Selected product work</Eyebrow>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5.8vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#242522]">
              Systems engineered for real production demands
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#52544E] sm:text-lg">
              A detailed archive of the technical challenges, architectural choices, and digital
              products built across AI tooling, infrastructure, mobile, and fintech.
            </p>
          </div>
        </Container>
      </section>

      {/* Sticky Filter Bar */}
      <section className="sticky top-16 z-30 border-b border-[#242522]/[0.08] bg-[#EAE5D9]/95 py-4 backdrop-blur-md">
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
                    className={`cursor-pointer rounded-[8px] border px-4 py-2 font-mono text-[12px] transition-colors duration-150 ${
                      active
                        ? "border-[#172B25] bg-[#172B25] font-medium text-[#F3F0E8]"
                        : "border-[#242522]/[0.12] bg-[#FAF8F3] text-[#52544E] hover:border-[#C66B45] hover:text-[#242522]"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[12px] tabular-nums text-[#74766E]">
              Showing {filteredCases.length} of {CASE_STUDIES.length} case studies
            </span>
          </div>
        </Container>
      </section>

      {/* Case Studies List */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="space-y-8">
            {filteredCases.map((project, index) => {
              const reverse = index % 2 === 1;
              return (
                <article
                  key={project.id}
                  className="rounded-[18px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6 sm:p-10"
                >
                  <div
                    className={`grid items-center gap-10 lg:grid-cols-2 ${
                      reverse ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    <div>
                      <ProjectMockup project={project} />
                    </div>

                    <div className="space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#242522]/[0.08] pb-3.5 font-mono text-[12px]">
                        <span className="tabular-nums text-[#C66B45]">
                          Case 0{index + 1} &middot; {project.category}
                        </span>
                        <span className="text-[#74766E]">{project.mark}</span>
                      </div>

                      <div>
                        <h2 className="font-display text-3xl font-medium tracking-[-0.025em] text-[#242522]">
                          <Link
                            to="/work/$id"
                            params={{ id: project.id }}
                            className="transition-colors duration-150 hover:text-[#C66B45]"
                          >
                            {project.name}
                          </Link>
                        </h2>
                        <p className="mt-2 text-base font-medium text-[#172B25]">
                          {project.tagline}
                        </p>
                        <p className="mt-3 text-sm leading-7 text-[#52544E]">
                          {project.description}
                        </p>
                      </div>

                      <div className="grid gap-5 border-t border-[#242522]/[0.08] pt-5 sm:grid-cols-2">
                        <div>
                          <p className="font-mono text-[12px] text-[#172B25]">The challenge</p>
                          <p className="mt-2 text-xs leading-6 text-[#52544E]">
                            {project.challenge}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[12px] text-[#C66B45]">Architecture</p>
                          <p className="mt-2 text-xs leading-6 text-[#52544E]">
                            {project.solution}
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-[#242522]/[0.08] pt-5">
                        <p className="mb-3 font-mono text-[12px] text-[#74766E]">
                          Delivered modules
                        </p>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {project.shipped.map((item) => (
                            <div
                              key={item}
                              className="flex items-start gap-2 text-xs text-[#242522]"
                            >
                              <Check
                                strokeWidth={1.5}
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C66B45]"
                              />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#242522]/[0.08] pt-5">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((t) => (
                            <span key={t} className="velnix-keycap">
                              {t}
                            </span>
                          ))}
                        </div>

                        <Link
                          to="/work/$id"
                          params={{ id: project.id }}
                          className="inline-flex h-10 items-center gap-2 rounded-[8px] bg-[#172B25] px-4 text-xs font-medium text-[#F3F0E8] transition-colors duration-150 hover:bg-[#C66B45]"
                        >
                          <span>View case study</span>
                          <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <FinalCtaSection />
      <SiteFooter />
    </main>
  );
}
