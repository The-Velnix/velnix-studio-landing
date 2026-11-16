import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { FinalCtaSection } from "@/components/final-cta";
import { Eyebrow, SectionIntro } from "@/components/section";
import { Container, SiteFooter, SiteHeader } from "@/components/site-shell";
import { PROCESS_STAGES, WORKING_STANDARDS } from "@/lib/velnix-data";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Our Process | The Velnix" },
      {
        name: "description",
        content:
          "From first thought to production: Discovery, Direction, Delivery, Release, and Iteration with weekly working demos and transparent ownership.",
      },
    ],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  const reduce = useReducedMotion();

  return (
    <main className="min-h-screen bg-[#080B12] text-[#F5F7FA]">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.08] pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-55 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        <div className="pointer-events-none absolute right-0 top-12 h-80 w-80 rounded-full bg-[#1A0285]/45 blur-[130px]" />

        <Container className="relative z-10">
          <div className="max-w-4xl">
            <Eyebrow index="Process">How Delivery Works</Eyebrow>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-display text-[clamp(2.6rem,6vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#F5F7FA]"
            >
              From first thought to{" "}
              <span className="font-accent italic font-normal text-[#46D1BF]">
                dependable production.
              </span>
            </motion.h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#A6B0BD] sm:text-lg">
              Software delivery should never feel like a black box. Our five-stage workflow keeps
              decisions visible, risks small, and working software in front of you every single
              week.
            </p>
          </div>
        </Container>
      </section>

      {/* Five Stages Deep Dive */}
      <section className="border-b border-white/[0.08] py-20 md:py-28">
        <Container>
          <SectionIntro
            index="01"
            eyebrow="Delivery Architecture"
            titleText="Five focused stages. Clear accountability."
            body="Each phase produces concrete artifacts so you always know what is built, why decisions were made, and what comes next."
          />

          <div className="space-y-6">
            {PROCESS_STAGES.map((stage, idx) => (
              <motion.article
                key={stage.id}
                initial={reduce ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.05 }}
                className="grid gap-6 rounded-3xl border border-white/[0.08] bg-[#101722]/65 p-7 transition-colors hover:border-[#46D1BF]/45 sm:p-10 lg:grid-cols-[0.35fr_1fr_0.65fr] lg:items-center"
              >
                <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-2">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#46D1BF]/40 bg-[#080B12] font-mono text-sm font-semibold text-[#00FFC6]">
                    {stage.id}
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#46D1BF]">
                      {stage.phase}
                    </p>
                    <h2 className="font-display text-3xl font-semibold text-[#F5F7FA]">
                      {stage.label}
                    </h2>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold text-[#F5F7FA] sm:text-2xl">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#A6B0BD] sm:text-[15px]">
                    {stage.detail}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-[#080B12]/75 p-5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A6B0BD]/70">
                    Stage Deliverables
                  </p>
                  <ul className="mt-3 space-y-2">
                    {stage.outputs.map((out) => (
                      <li key={out} className="flex items-start gap-2.5 text-xs text-[#F5F7FA]/90">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00FFC6]" />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      {/* Working Standards */}
      <section className="border-b border-white/[0.08] bg-[#101722]/35 py-20 md:py-28">
        <Container>
          <SectionIntro
            index="02"
            eyebrow="Working Standard"
            titleText="Less risk. More visibility."
            body="The structural guarantees we bring to every repository, access boundary, and weekly review."
            action={
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#00FFC6] hover:text-[#46D1BF]"
              >
                <span>Discuss your timeline</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            }
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKING_STANDARDS.map((std, idx) => (
              <motion.div
                key={std.title}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="rounded-2xl border border-white/[0.08] bg-[#0C111B]/95 p-7"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#46D1BF]">
                  Standard 0{idx + 1}
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-[#F5F7FA]">
                  {std.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#A6B0BD]">{std.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <FinalCtaSection />
      <SiteFooter />
    </main>
  );
}
