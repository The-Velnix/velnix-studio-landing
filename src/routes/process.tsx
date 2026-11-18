import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { FinalCtaSection } from "@/components/final-cta";
import { Eyebrow, SectionIntro } from "@/components/section";
import { Container, SiteFooter, SiteHeader } from "@/components/site-shell";
import { PROCESS_STAGES, WORKING_STANDARDS } from "@/lib/velnix-data";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Process & how we work | Velnix" },
      {
        name: "description",
        content:
          "How Velnix turns ambitious product ideas into dependable software: 01 Discover, 02 Strategize, 03 Design, 04 Engineer, 05 Launch & Evolve.",
      },
    ],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <main className="min-h-screen bg-[#F3F0E8] text-[#242522]">
      <SiteHeader />

      {/* Hero */}
      <section className="border-b border-[#242522]/[0.08] bg-[#F3F0E8] pt-32 pb-16 md:pt-36 md:pb-24">
        <Container>
          <div className="max-w-4xl">
            <Eyebrow index="Process">How delivery works</Eyebrow>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#242522]">
              From initial thought to dependable production
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#52544E] sm:text-lg">
              Software delivery should never feel opaque. Our five-stage process keeps decisions
              documented, architectural risks small, and working software visible every week.
            </p>
          </div>
        </Container>
      </section>

      {/* Five Stages Deep Dive */}
      <section className="border-b border-[#242522]/[0.08] bg-[#EAE5D9] py-16 md:py-24">
        <Container>
          <SectionIntro
            index="01"
            eyebrow="Delivery stages"
            titleText="Five structured phases with clear ownership"
            body="Each stage produces concrete artifacts so stakeholders always know what was decided, what is shipped, and what happens next."
          />

          <div className="divide-y divide-[#242522]/[0.08] overflow-hidden rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3]">
            {PROCESS_STAGES.map((stage) => (
              <article
                key={stage.id}
                className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.38fr_1fr_0.65fr] lg:items-center"
              >
                <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#242522]/[0.08] bg-[#172B25] font-mono text-sm font-medium tabular-nums text-[#C66B45]">
                    {stage.id}
                  </span>
                  <div>
                    <p className="font-mono text-[12px] text-[#74766E]">{stage.label}</p>
                    <h2 className="font-display text-2xl font-medium text-[#242522] sm:text-3xl">
                      {stage.phase}
                    </h2>
                  </div>
                </div>

                <div className="lg:border-l lg:border-[#242522]/[0.08] lg:pl-8">
                  <h3 className="font-display text-xl font-medium text-[#172B25] sm:text-2xl">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#52544E] sm:text-[15px]">
                    {stage.detail}
                  </p>
                </div>

                <div className="rounded-[10px] border border-[#242522]/[0.08] bg-[#F3F0E8] p-5">
                  <p className="font-mono text-[12px] text-[#74766E]">Stage deliverables</p>
                  <ul className="mt-3 space-y-2">
                    {stage.outputs.map((out) => (
                      <li key={out} className="flex items-start gap-2.5 text-xs text-[#242522]">
                        <Check
                          strokeWidth={1.5}
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C66B45]"
                        />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Working Standards */}
      <section className="border-b border-[#242522]/[0.08] bg-[#F3F0E8] py-16 md:py-24">
        <Container>
          <SectionIntro
            index="02"
            eyebrow="Working standard"
            titleText="Clear IP boundaries and weekly visibility"
            body="The structural guarantees we bring to every repository, access agreement, and sprint demo."
            action={
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#172B25] hover:text-[#C66B45]"
              >
                <span>Discuss your project timeline</span>
                <ArrowUpRight
                  strokeWidth={1.5}
                  className="h-4 w-4 text-[#74766E] group-hover:text-[#C66B45]"
                />
              </Link>
            }
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WORKING_STANDARDS.map((std, idx) => (
              <div
                key={std.title}
                className="rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6"
              >
                <span className="font-mono text-[12px] tabular-nums text-[#C66B45]">
                  Standard 0{idx + 1}
                </span>
                <h3 className="mt-4 font-display text-xl font-medium text-[#242522]">
                  {std.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#52544E]">{std.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <FinalCtaSection />
      <SiteFooter />
    </main>
  );
}
