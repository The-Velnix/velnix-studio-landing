import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { FinalCtaSection } from "@/components/final-cta";
import { ProjectMockup } from "@/components/project-mockups";
import { Eyebrow } from "@/components/section";
import { Container, SiteFooter, SiteHeader } from "@/components/site-shell";
import { CASE_STUDIES } from "@/lib/velnix-data";

export const Route = createFileRoute("/work/$id")({
  loader: ({ params }) => {
    const project = CASE_STUDIES.find((item) => item.id === params.id);
    if (!project) throw notFound();
    return { project, id: params.id };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.project.name ?? "Project Details"} | The Velnix` },
      {
        name: "description",
        content: loaderData?.project.description ?? "Case study details from The Velnix.",
      },
    ],
  }),
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const { project, id } = Route.useLoaderData();
  const reduce = useReducedMotion();

  const currentIndex = CASE_STUDIES.findIndex((c) => c.id === id);
  const prevIndex = (currentIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length;
  const nextIndex = (currentIndex + 1) % CASE_STUDIES.length;
  const adjacentProjects = [
    { label: "Previous Case Study", data: CASE_STUDIES[prevIndex] },
    { label: "Next Case Study", data: CASE_STUDIES[nextIndex] },
  ];

  return (
    <main className="min-h-screen bg-[#080B12] text-[#F5F7FA]">
      <SiteHeader />

      {/* Case Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.08] pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-55 [mask-image:linear-gradient(to_bottom,black,transparent_95%)]" />
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[440px] w-[720px] -translate-x-1/2 opacity-20 blur-[130px]"
          style={{ backgroundColor: project.accent }}
        />

        <Container className="relative z-10">
          <Link
            to="/work"
            className="mb-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6B0BD] transition-colors hover:text-[#00FFC6]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to all work</span>
          </Link>

          <div className="grid gap-10 lg:grid-cols-[1.35fr_0.85fr] lg:items-end">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <Eyebrow>{project.category}</Eyebrow>
              <h1 className="mt-4 font-display text-[clamp(2.8rem,6.5vw,5.5rem)] font-semibold leading-[0.94] tracking-[-0.05em] text-[#F5F7FA]">
                {project.name}
              </h1>
              <p className="mt-5 max-w-2xl text-lg font-medium leading-8 text-[#46D1BF] sm:text-xl">
                {project.tagline}
              </p>
            </motion.div>

            {/* Verified Architecture Specification Box */}
            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-[#101722]/80 p-6 backdrop-blur-md sm:grid-cols-3">
              {project.specs.map((spec) => (
                <div key={spec.label}>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#A6B0BD]/70">
                    {spec.label}
                  </p>
                  <p className="mt-1.5 font-display text-sm font-semibold text-[#F5F7FA]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Interactive Mockup & Overview */}
      <section className="border-b border-white/[0.08] bg-[#101722]/35 py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <ProjectMockup project={project} />
            </motion.div>

            <div className="space-y-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#46D1BF]">
                  Overview
                </p>
                <p className="mt-3 text-base leading-8 text-[#A6B0BD]">{project.description}</p>
              </div>

              <div className="border-t border-white/[0.08] pt-7">
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#46D1BF]">
                  Technology Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-[#080B12] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#F5F7FA]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/[0.08] pt-7">
                <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#46D1BF]">
                  What Was Delivered
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {project.shipped.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-snug text-[#F5F7FA]/90"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00FFC6]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Challenge & Solution */}
      <section className="border-b border-white/[0.08] py-16 md:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-white/[0.08] bg-[#101722]/60 p-8 sm:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#46D1BF]">
                01 / The Challenge
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#F5F7FA]">
                Why existing tools fell short
              </h2>
              <p className="mt-4 text-sm leading-8 text-[#A6B0BD] sm:text-base">
                {project.challenge}
              </p>
            </div>

            <div className="rounded-3xl border border-white/[0.08] bg-[#101722]/60 p-8 sm:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00FFC6]">
                02 / Our Solution
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-[#F5F7FA]">
                How we architected it
              </h2>
              <p className="mt-4 text-sm leading-8 text-[#A6B0BD] sm:text-base">
                {project.solution}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Previous & Next Case Studies */}
      <section className="bg-[#101722]/30 py-20 md:py-24">
        <Container>
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#46D1BF]">
                Keep Exploring
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#F5F7FA] sm:text-4xl">
                More Selected Work
              </h2>
            </div>
            <Link
              to="/work"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-[#080B12] px-5 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#00FFC6] hover:text-[#00FFC6]"
            >
              <span>All case studies</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {adjacentProjects.map(({ label, data }) => (
              <Link
                key={data.id}
                to="/work/$id"
                params={{ id: data.id }}
                className="group flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#0C111B]/95 p-7 transition-all duration-300 hover:border-[#46D1BF]/50"
              >
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#46D1BF]">
                    {label} &bull; {data.category}
                  </span>
                  <div className="mt-3 flex items-center justify-between gap-4">
                    <h3 className="font-display text-2xl font-semibold text-[#F5F7FA] transition-colors group-hover:text-[#00FFC6]">
                      {data.name}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 text-[#A6B0BD] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00FFC6]" />
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[#A6B0BD]">{data.tagline}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 font-mono text-[10px] uppercase tracking-wider text-[#A6B0BD]/70">
                  <span>Case {data.mark}</span>
                  <span className="text-[#00FFC6]">Read case study &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <FinalCtaSection />
      <SiteFooter />
    </main>
  );
}
