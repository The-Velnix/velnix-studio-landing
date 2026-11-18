import { createFileRoute, Link, notFound } from "@tanstack/react-router";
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
      { title: `${loaderData?.project.name ?? "Case study"} | Velnix` },
      {
        name: "description",
        content: loaderData?.project.description ?? "Case study details from Velnix.",
      },
    ],
  }),
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const { project, id } = Route.useLoaderData();

  const currentIndex = CASE_STUDIES.findIndex((c) => c.id === id);
  const prevIndex = (currentIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length;
  const nextIndex = (currentIndex + 1) % CASE_STUDIES.length;
  const adjacentProjects = [
    { label: "Previous case study", data: CASE_STUDIES[prevIndex] },
    { label: "Next case study", data: CASE_STUDIES[nextIndex] },
  ];

  return (
    <main className="min-h-screen bg-[#F3F0E8] text-[#242522]">
      <SiteHeader />

      {/* Case Hero */}
      <section className="border-b border-[#242522]/[0.08] bg-[#F3F0E8] pt-32 pb-16 md:pt-36 md:pb-24">
        <Container>
          <Link
            to="/work"
            className="mb-8 inline-flex items-center gap-2 font-mono text-[12px] text-[#52544E] transition-colors duration-150 hover:text-[#C66B45]"
          >
            <ArrowLeft strokeWidth={1.5} className="h-3.5 w-3.5" />
            <span>Back to all work</span>
          </Link>

          <div className="grid gap-10 lg:grid-cols-[1.35fr_0.85fr] lg:items-end">
            <div>
              <Eyebrow index={`0${currentIndex + 1}`}>{project.category}</Eyebrow>
              <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#242522]">
                {project.name}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-7 text-[#172B25] sm:text-xl">
                {project.tagline}
              </p>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[#242522]/[0.08] overflow-hidden rounded-[12px] border border-[#242522]/[0.08] bg-[#FAF8F3] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {project.specs.map((spec) => (
                <div key={spec.label} className="p-5">
                  <p className="font-mono text-[12px] text-[#74766E]">{spec.label}</p>
                  <p className="mt-1.5 font-display text-sm font-medium text-[#242522]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Specimen & Technical Overview */}
      <section className="border-b border-[#242522]/[0.08] bg-[#EAE5D9] py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div>
              <ProjectMockup project={project} />
            </div>

            <div className="space-y-8 rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6 sm:p-8">
              <div>
                <p className="font-mono text-[12px] text-[#C66B45]">Overview</p>
                <p className="mt-3 text-base leading-7 text-[#52544E]">{project.description}</p>
              </div>

              <div className="border-t border-[#242522]/[0.08] pt-6">
                <p className="mb-4 font-mono text-[12px] text-[#172B25]">Technology stack</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="velnix-keycap">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#242522]/[0.08] pt-6">
                <p className="mb-4 font-mono text-[12px] text-[#172B25]">Delivered scope</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {project.shipped.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-snug text-[#242522]"
                    >
                      <Check strokeWidth={1.5} className="mt-0.5 h-4 w-4 shrink-0 text-[#C66B45]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Challenge & Architectural Solution */}
      <section className="border-b border-[#242522]/[0.08] bg-[#F3F0E8] py-16 md:py-24">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-7 sm:p-8">
              <p className="font-mono text-[12px] tabular-nums text-[#C66B45]">
                01 &middot; The challenge
              </p>
              <h2 className="mt-3 font-display text-2xl font-medium text-[#242522]">
                Operational bottlenecks to solve
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#52544E] sm:text-base">
                {project.challenge}
              </p>
            </div>

            <div className="rounded-[14px] border border-[#242522]/[0.1] bg-[#172B25] p-7 text-[#F3F0E8] sm:p-8">
              <p className="font-mono text-[12px] tabular-nums text-[#C66B45]">
                02 &middot; Architectural solution
              </p>
              <h2 className="mt-3 font-display text-2xl font-medium text-[#F3F0E8]">
                System design &amp; execution
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#B4B8A3] sm:text-base">
                {project.solution}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Previous & Next Case Studies */}
      <section className="bg-[#EAE5D9] py-16 md:py-24">
        <Container>
          <div className="mb-8 flex flex-col gap-4 border-b border-[#242522]/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[12px] text-[#C66B45]">Archive navigation</p>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#242522]">
                More selected work
              </h2>
            </div>
            <Link
              to="/work"
              className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[#242522]/[0.14] bg-[#FAF8F3] px-4 text-xs font-medium text-[#242522] transition-colors duration-150 hover:bg-[#172B25] hover:text-[#F3F0E8]"
            >
              <span>All case studies</span>
              <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {adjacentProjects.map(({ label, data }) => (
              <Link
                key={data.id}
                to="/work/$id"
                params={{ id: data.id }}
                className="group flex flex-col justify-between rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6 transition-colors duration-150 hover:border-[#C66B45]"
              >
                <div>
                  <span className="font-mono text-[12px] text-[#74766E]">
                    {label} &middot; {data.category}
                  </span>
                  <div className="mt-3 flex items-center justify-between gap-4">
                    <h3 className="font-display text-2xl font-medium text-[#242522] transition-colors duration-150 group-hover:text-[#C66B45]">
                      {data.name}
                    </h3>
                    <ArrowUpRight
                      strokeWidth={1.5}
                      className="h-5 w-5 text-[#74766E] group-hover:text-[#C66B45]"
                    />
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[#52544E]">{data.tagline}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#242522]/[0.08] pt-4 font-mono text-[12px] text-[#74766E]">
                  <span>Case {data.mark}</span>
                  <span className="text-[#172B25] group-hover:text-[#C66B45]">
                    Read case study &rarr;
                  </span>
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
