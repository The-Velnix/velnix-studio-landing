import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { FinalCtaSection } from "@/components/final-cta";
import { ProjectMockup } from "@/components/project-mockups";
import { Eyebrow, SectionIntro } from "@/components/section";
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
      { title: loaderData?.project.seoTitle ?? "Project | The Velnix" },
      {
        name: "description",
        content: loaderData?.project.seoDescription ?? "Project details from The Velnix.",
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
    { label: "Previous project", data: CASE_STUDIES[prevIndex] },
    { label: "Next project", data: CASE_STUDIES[nextIndex] },
  ];

  const hasSolutionMatrix = Boolean(project.solutionFeatures?.length);
  const hasStandoutPoints = Boolean(project.standoutPoints?.length);
  const hasTechAreas = Boolean(project.techAreas?.length);

  return (
    <main className="min-h-screen bg-[#F3F0E8] text-[#242522]">
      <SiteHeader />

      {/* Project Hero */}
      <section className="border-b border-[#242522]/[0.08] bg-[#F3F0E8] pt-32 pb-16 md:pt-36 md:pb-24">
        <Container>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 font-mono text-[12px] text-[#52544E] transition-colors duration-150 hover:text-[#C66B45]"
            >
              <ArrowLeft strokeWidth={1.5} className="h-3.5 w-3.5" />
              <span>Back to all work</span>
            </Link>

            <span
              className={`rounded-[6px] px-3 py-1 font-mono text-[12px] font-medium ${
                project.status === "Ongoing"
                  ? "bg-[#C66B45]/[0.15] text-[#C66B45]"
                  : "bg-[#172B25] text-[#F3F0E8]"
              }`}
            >
              Status: {project.status}
            </span>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <Eyebrow index={project.mark}>{project.category}</Eyebrow>
              <h1 className="mt-4 font-display text-[clamp(2.35rem,5.4vw,4.35rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#242522]">
                {project.name}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-7 text-[#172B25] sm:text-xl">
                {project.subtitle}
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

      {/* Specimen & Full Overview */}
      <section className="border-b border-[#242522]/[0.08] bg-[#EAE5D9] py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <ProjectMockup project={project} />
            </div>

            <div className="space-y-7 rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6 sm:p-8">
              <div>
                <p className="font-mono text-[12px] text-[#C66B45]">Overview</p>
                <div className="mt-3 space-y-4 text-base leading-7 text-[#52544E]">
                  {project.overview.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#242522]/[0.08] pt-6">
                <p className="font-mono text-[12px] text-[#172B25]">Work by {project.builtBy}</p>
                <p className="mt-2 text-sm leading-6 text-[#52544E]">{project.services}</p>
              </div>

              <div className="border-t border-[#242522]/[0.08] pt-6">
                <p className="mb-4 font-mono text-[12px] text-[#172B25]">
                  {project.deliverablesHeading}
                </p>
                <div className="grid gap-3">
                  {project.delivered.map((item) => (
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

              {!hasTechAreas && (
                <div className="border-t border-[#242522]/[0.08] pt-6">
                  <p className="mb-3 font-mono text-[12px] text-[#74766E]">Focus areas</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tag) => (
                      <span key={tag} className="velnix-keycap">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Challenge & Outcome */}
      <section className="border-b border-[#242522]/[0.08] bg-[#F3F0E8] py-16 md:py-24">
        <Container>
          {project.challenge && project.challenge.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-7 sm:p-8">
                <p className="font-mono text-[12px] tabular-nums text-[#C66B45]">
                  01 &middot; The challenge
                </p>
                <h2 className="mt-3 font-display text-2xl font-medium text-[#242522]">
                  Operational problem addressed
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-7 text-[#52544E] sm:text-base">
                  {project.challenge.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="rounded-[14px] border border-[#242522]/[0.1] bg-[#172B25] p-7 text-[#F3F0E8] sm:p-8">
                <p className="font-mono text-[12px] tabular-nums text-[#C66B45]">
                  02 &middot; {project.outcomeHeading}
                </p>
                <h2 className="mt-3 font-display text-2xl font-medium text-[#F3F0E8]">
                  Connected impact
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#B4B8A3] sm:text-base">
                  {project.outcome}
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-[14px] border border-[#242522]/[0.1] bg-[#172B25] p-7 text-[#F3F0E8] sm:p-10">
              <p className="font-mono text-[12px] text-[#C66B45]">{project.outcomeHeading}</p>
              <h2 className="mt-3 font-display text-2xl font-medium text-[#F3F0E8] sm:text-3xl">
                Supporting clear communication for devotees
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-[#B4B8A3] sm:text-base">
                {project.outcome}
              </p>
            </div>
          )}
        </Container>
      </section>

      {/* Solution Feature Matrix */}
      {hasSolutionMatrix && project.solutionFeatures && (
        <section className="border-b border-[#242522]/[0.08] bg-[#FAF8F3] py-16 md:py-24">
          <Container>
            <SectionIntro
              eyebrow="The solution and how it helps"
              titleText="Connected capabilities from phone call to kitchen handoff"
              body="Each verified module works off a shared backend so staff and owners stay aligned throughout service."
            />

            <div className="overflow-hidden rounded-[14px] border border-[#242522]/[0.08] bg-[#F3F0E8]">
              <div className="hidden border-b border-[#242522]/[0.08] bg-[#EAE5D9] px-6 py-3.5 font-mono text-[12px] text-[#52544E] lg:grid lg:grid-cols-[0.7fr_1.15fr_1.15fr] lg:gap-6">
                <span>Feature</span>
                <span>What it does</span>
                <span>How it helps</span>
              </div>
              <div className="divide-y divide-[#242522]/[0.08]">
                {project.solutionFeatures.map((row) => (
                  <div
                    key={row.feature}
                    className="grid gap-3 bg-[#FAF8F3] p-6 lg:grid-cols-[0.7fr_1.15fr_1.15fr] lg:items-start lg:gap-6"
                  >
                    <h3 className="font-display text-lg font-medium text-[#242522]">
                      {row.feature}
                    </h3>
                    <p className="text-sm leading-6 text-[#52544E]">{row.whatItDoes}</p>
                    <p className="text-sm leading-6 text-[#172B25]">{row.howItHelps}</p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* What Makes the Project Stand Out */}
      {hasStandoutPoints && project.standoutPoints && (
        <section className="border-b border-[#242522]/[0.08] bg-[#EAE5D9] py-16 md:py-24">
          <Container>
            <SectionIntro
              eyebrow="Architecture highlights"
              titleText="What makes the project stand out"
            />
            <div className="grid gap-6 md:grid-cols-3">
              {project.standoutPoints.map((point, idx) => (
                <article
                  key={point.title}
                  className="rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6 sm:p-7"
                >
                  <span className="font-mono text-[12px] tabular-nums text-[#C66B45]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-medium text-[#242522]">
                    {point.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-[#52544E]">{point.description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Technology Stack */}
      {hasTechAreas && project.techAreas && (
        <section className="border-b border-[#242522]/[0.08] bg-[#F3F0E8] py-16 md:py-24">
          <Container>
            <SectionIntro eyebrow="Technology stack" titleText="Core platforms and tools" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.techAreas.map((group) => (
                <div
                  key={group.area}
                  className="rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-5"
                >
                  <p className="font-mono text-[12px] text-[#C66B45]">{group.area}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.technologies.map((tech) => (
                      <span key={tech} className="velnix-keycap">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Previous & Next Projects */}
      <section className="bg-[#EAE5D9] py-16 md:py-24">
        <Container>
          <div className="mb-8 flex flex-col gap-4 border-b border-[#242522]/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[12px] text-[#C66B45]">Portfolio navigation</p>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#242522]">
                More projects
              </h2>
            </div>
            <Link
              to="/work"
              className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[#242522]/[0.14] bg-[#FAF8F3] px-4 text-xs font-medium text-[#242522] transition-colors duration-150 hover:bg-[#172B25] hover:text-[#F3F0E8]"
            >
              <span>All projects</span>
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
                      className="h-5 w-5 shrink-0 text-[#74766E] group-hover:text-[#C66B45]"
                    />
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[#52544E]">{data.cardDescription}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#242522]/[0.08] pt-4 font-mono text-[12px] text-[#74766E]">
                  <span>
                    Project {data.mark} &middot; {data.status}
                  </span>
                  <span className="text-[#172B25] group-hover:text-[#C66B45]">
                    {data.ctaLabel} &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <FinalCtaSection
        title={project.closingCta?.title}
        subtitle=""
        description={project.closingCta?.description}
        ctaLabel={project.closingCta?.buttonLabel ?? "Discuss Your Project"}
      />
      <SiteFooter />
    </main>
  );
}
