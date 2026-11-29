import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { FinalCtaSection } from "@/components/final-cta";
import { Eyebrow, SectionIntro } from "@/components/section";
import { Container, SiteFooter, SiteHeader } from "@/components/site-shell";
import { CAPABILITIES, CASE_STUDIES, ENGAGEMENT_MODELS } from "@/lib/velnix-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & capabilities | Velnix" },
      {
        name: "description",
        content:
          "Web development, mobile application development, UI/UX design, custom software engineering, AI & automation, product development, and cloud backend solutions.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#F3F0E8] text-[#242522]">
      <SiteHeader />

      {/* Hero */}
      <section className="border-b border-[#F3F0E8]/[0.08] bg-[#172B25] pt-32 pb-16 text-[#F3F0E8] md:pt-36 md:pb-24">
        <Container>
          <div className="max-w-4xl">
            <Eyebrow index="Services" tone="dark">
              Capabilities &amp; engagements
            </Eyebrow>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#F3F0E8]">
              Product strategy, design, and engineering under one accountable studio
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#B4B8A3] sm:text-lg">
              From initial product direction to production-grade software, AI pipelines, and cloud
              systems, every engagement is built to solve real operational problems without handoff
              gaps.
            </p>

            {/* Quick Anchor Strip */}
            <div className="mt-8 flex flex-wrap gap-2">
              {CAPABILITIES.map((cap) => (
                <a
                  key={cap.id}
                  href={`#${cap.slug}`}
                  className="rounded-[6px] border border-[#F3F0E8]/[0.14] bg-[#11211C] px-3 py-1.5 font-mono text-[12px] tabular-nums text-[#F3F0E8] transition-colors duration-150 hover:border-[#C66B45] hover:bg-[#C66B45] hover:text-[#FAF8F3]"
                >
                  {cap.id} &middot; {cap.shortTitle}
                </a>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Nine Core Capabilities Directory */}
      <section className="border-b border-[#242522]/[0.08] bg-[#F3F0E8] py-20 md:py-24">
        <Container>
          <SectionIntro
            index="01"
            eyebrow="Core capabilities"
            titleText="End-to-end digital product disciplines"
            body="Explore how each discipline translates business requirements into maintainable architecture and refined user experiences."
          />

          <div className="space-y-6">
            {CAPABILITIES.map((cap) => {
              const related = CASE_STUDIES.filter((cs) => cap.relatedProjects.includes(cs.id));
              return (
                <article
                  id={cap.slug}
                  key={cap.id}
                  className="scroll-mt-24 rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6 sm:p-8"
                >
                  <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
                    <div>
                      <div className="flex items-center gap-3 font-mono text-[12px]">
                        <span className="font-medium tabular-nums text-[#C66B45]">{cap.id}</span>
                        <span className="h-px w-6 bg-[#242522]/[0.12]" />
                        <span className="text-[#74766E]">{cap.shortTitle}</span>
                      </div>
                      <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.02em] text-[#242522] sm:text-3xl">
                        {cap.title}
                      </h2>
                      <p className="mt-2 text-base font-medium text-[#172B25]">{cap.summary}</p>
                      <p className="mt-3 text-sm leading-7 text-[#52544E] sm:text-[15px]">
                        {cap.description}
                      </p>

                      {related.length > 0 && (
                        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#242522]/[0.08] pt-5">
                          <span className="font-mono text-[12px] text-[#74766E]">Applied in:</span>
                          {related.map((cs) => (
                            <Link
                              key={cs.id}
                              to="/work/$id"
                              params={{ id: cs.id }}
                              className="inline-flex items-center gap-1 rounded-[6px] border border-[#242522]/[0.12] bg-[#F3F0E8] px-3 py-1 text-xs font-medium text-[#242522] transition-colors duration-150 hover:border-[#C66B45] hover:bg-[#172B25] hover:text-[#F3F0E8]"
                            >
                              {cs.name}
                              <ArrowUpRight strokeWidth={1.5} className="h-3 w-3 text-[#C66B45]" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col justify-between rounded-[10px] border border-[#242522]/[0.08] bg-[#EAE5D9] p-6">
                      <div>
                        <p className="font-mono text-[12px] text-[#172B25]">Key deliverables</p>
                        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                          {cap.deliverables.map((d) => (
                            <li
                              key={d}
                              className="flex items-start gap-2.5 text-sm leading-5 text-[#242522]"
                            >
                              <Check
                                strokeWidth={1.5}
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#C66B45]"
                              />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 border-t border-[#242522]/[0.08] pt-5">
                        <p className="mb-3 font-mono text-[12px] text-[#74766E]">
                          Technologies &amp; practices
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {cap.labels.map((lbl) => (
                            <span
                              key={lbl}
                              className="rounded-[6px] border border-[#242522]/[0.08] bg-[#FAF8F3] px-2.5 py-1 font-mono text-[12px] text-[#242522]"
                            >
                              {lbl}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Engagement Models */}
      <section className="border-b border-[#242522]/[0.08] bg-[#EAE5D9] py-20 text-[#242522] md:py-24">
        <Container>
          <SectionIntro
            index="02"
            eyebrow="Ways to work together"
            titleText="Four focused engagement structures"
            body="Choose the structure aligned with your product stage. We confirm exact scope, milestones, and deliverables after discovery."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {ENGAGEMENT_MODELS.map((model) => (
              <article
                key={model.n}
                className="flex flex-col justify-between rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-7 transition-colors duration-150 hover:border-[#C66B45]"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#242522]/[0.08] pb-4 font-mono text-[12px] tabular-nums">
                    <span className="font-medium text-[#C66B45]">{model.n}</span>
                    <span className="rounded-[6px] border border-[#242522]/[0.08] bg-[#F3F0E8] px-2.5 py-1 text-[#52544E]">
                      {model.time}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.02em] text-[#242522]">
                    {model.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#52544E]">{model.text}</p>
                </div>

                <div className="mt-7 grid gap-2.5 border-t border-[#242522]/[0.08] pt-6 sm:grid-cols-2">
                  {model.includes.map((inc) => (
                    <div key={inc} className="flex items-center gap-2 text-xs text-[#242522]">
                      <Check strokeWidth={1.5} className="h-3.5 w-3.5 shrink-0 text-[#C66B45]" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <FinalCtaSection />
      <SiteFooter />
    </main>
  );
}
