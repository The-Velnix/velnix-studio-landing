import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { FinalCtaSection } from "@/components/final-cta";
import { Eyebrow, SectionIntro } from "@/components/section";
import { Container, SiteFooter, SiteHeader } from "@/components/site-shell";
import { CAPABILITIES, CASE_STUDIES, ENGAGEMENT_MODELS } from "@/lib/velnix-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Capabilities | The Velnix" },
      {
        name: "description",
        content:
          "Web development, mobile app development, UI/UX design, custom software, AI & machine learning, business automation, cloud backend, and digital transformation.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const reduce = useReducedMotion();

  return (
    <main className="min-h-screen bg-[#080B12] text-[#F5F7FA]">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.08] pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-55 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        <div className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#1A0285]/45 blur-[130px]" />
        <div className="pointer-events-none absolute right-0 top-10 h-80 w-80 rounded-full bg-[#1F727E]/30 blur-[130px]" />

        <Container className="relative z-10">
          <div className="max-w-4xl">
            <Eyebrow index="Services">Capabilities &amp; Engagements</Eyebrow>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-display text-[clamp(2.6rem,6vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#F5F7FA]"
            >
              Product strategy, design, and engineering under{" "}
              <span className="font-accent italic font-normal text-[#46D1BF]">
                one accountable roof.
              </span>
            </motion.h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#A6B0BD] sm:text-lg">
              From initial product direction to production-grade software, AI pipelines, and cloud
              systems, every engagement is built to solve real operational problems without handoff
              gaps.
            </p>

            {/* Quick Anchor Strip */}
            <div className="mt-10 flex flex-wrap gap-2">
              {CAPABILITIES.map((cap) => (
                <a
                  key={cap.id}
                  href={`#${cap.slug}`}
                  className="rounded-full border border-white/10 bg-[#101722] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#A6B0BD] transition-colors hover:border-[#00FFC6]/60 hover:text-[#00FFC6]"
                >
                  {cap.id}. {cap.shortTitle}
                </a>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Nine Core Capabilities */}
      <section className="border-b border-white/[0.08] py-20 md:py-28">
        <Container>
          <SectionIntro
            index="01"
            eyebrow="Core Capabilities"
            titleText="End-to-end digital product disciplines."
            body="Explore how each discipline translates business requirements into maintainable architecture and refined user experiences."
          />

          <div className="space-y-6">
            {CAPABILITIES.map((cap, idx) => {
              const related = CASE_STUDIES.filter((cs) => cap.relatedProjects.includes(cs.id));
              return (
                <motion.article
                  id={cap.slug}
                  key={cap.id}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.03 }}
                  className="scroll-mt-28 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#101722]/65 p-7 transition-colors hover:border-[#46D1BF]/40 sm:p-10"
                >
                  <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-semibold text-[#00FFC6]">
                          {cap.id}
                        </span>
                        <span className="h-px w-8 bg-white/15" />
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#46D1BF]">
                          {cap.shortTitle}
                        </span>
                      </div>
                      <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl">
                        {cap.title}
                      </h2>
                      <p className="mt-2 text-sm font-medium text-[#46D1BF]">{cap.summary}</p>
                      <p className="mt-4 text-sm leading-7 text-[#A6B0BD] sm:text-[15px]">
                        {cap.description}
                      </p>

                      {related.length > 0 && (
                        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-5">
                          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#A6B0BD]/70">
                            Applied in:
                          </span>
                          {related.map((cs) => (
                            <Link
                              key={cs.id}
                              to="/work/$id"
                              params={{ id: cs.id }}
                              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#080B12] px-3 py-1 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#00FFC6] hover:text-[#00FFC6]"
                            >
                              {cs.name}
                              <ArrowUpRight className="h-3 w-3" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#080B12]/70 p-6">
                      <div>
                        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#46D1BF]">
                          Key Deliverables
                        </p>
                        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                          {cap.deliverables.map((d) => (
                            <li
                              key={d}
                              className="flex items-start gap-2.5 text-xs leading-5 text-[#F5F7FA]/90"
                            >
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00FFC6]" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 border-t border-white/[0.07] pt-5">
                        <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[#A6B0BD]/70">
                          Technologies &amp; Practices
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {cap.labels.map((lbl) => (
                            <span
                              key={lbl}
                              className="rounded-full border border-white/10 bg-[#101722] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#A6B0BD]"
                            >
                              {lbl}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Engagement Models */}
      <section className="border-b border-white/[0.08] bg-[#101722]/35 py-20 md:py-28">
        <Container>
          <SectionIntro
            index="02"
            eyebrow="Ways To Work Together"
            titleText="Four focused engagement models."
            body="Choose the structure aligned with your product stage. We confirm exact scope, milestones, and deliverables after discovery."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {ENGAGEMENT_MODELS.map((model, idx) => (
              <motion.article
                key={model.n}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#0C111B]/95 p-8 transition-colors hover:border-[#00FFC6]/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#00FFC6]">
                      {model.n}
                    </span>
                    <span className="rounded-full border border-white/10 bg-[#101722] px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-[#46D1BF]">
                      {model.time}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-3xl font-semibold text-[#F5F7FA]">
                    {model.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#A6B0BD]">{model.text}</p>
                </div>

                <div className="mt-7 grid gap-2.5 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
                  {model.includes.map((inc) => (
                    <div key={inc} className="flex items-center gap-2 text-xs text-[#F5F7FA]/90">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#00FFC6]" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      <FinalCtaSection />
      <SiteFooter />
    </main>
  );
}
