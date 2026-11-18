import { createFileRoute } from "@tanstack/react-router";
import { Check, Compass, Signal } from "lucide-react";
import { FinalCtaSection } from "@/components/final-cta";
import { Eyebrow, SectionIntro } from "@/components/section";
import { Container, SiteFooter, SiteHeader } from "@/components/site-shell";
import {
  CLIENT_TRACK_RECORD,
  COMPANY_INFO,
  EXPERTISE_AREAS,
  FOUNDERS,
  OPERATING_PRINCIPLES,
} from "@/lib/velnix-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Velnix | Product design & technology engineering" },
      {
        name: "description",
        content:
          "Velnix is a technology company focused on designing, engineering, and shipping scalable digital products. Founded 1 June 2026.",
      },
      { property: "og:title", content: "About Velnix" },
      {
        property: "og:description",
        content:
          "Founded 1 June 2026 in Anand, Gujarat. Turning ambitious ideas into practical products and scalable digital experiences.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F3F0E8] text-[#242522]">
      <SiteHeader />

      {/* 1. Hero */}
      <section className="border-b border-[#242522]/[0.08] bg-[#F3F0E8] pt-32 pb-16 md:pt-36 md:pb-24">
        <Container>
          <div className="max-w-4xl">
            <Eyebrow index="About">Company narrative</Eyebrow>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#242522]">
              {COMPANY_INFO.legacyMissionTagline}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#52544E] sm:text-lg">
              {COMPANY_INFO.legalName} is a technology company focused on creating modern, scalable,
              and dependable digital products that help ambitious businesses solve real operational
              challenges.
            </p>
          </div>
        </Container>
      </section>

      {/* 2. Identity & Foundation + Areas of Expertise */}
      <section className="border-b border-[#242522]/[0.08] bg-[#EAE5D9] py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <Eyebrow index="01">Identity &amp; foundation</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.025em] text-[#242522] md:text-4xl">
                Who we are
              </h2>
              <div className="mt-6 space-y-4 text-[15px] leading-7 text-[#52544E] md:text-base">
                <p>
                  {COMPANY_INFO.legalName} is a technology studio founded on{" "}
                  <strong className="font-medium text-[#242522]">{COMPANY_INFO.founded}</strong>,
                  focused on engineering digital systems that address genuine business needs.
                </p>
                <p>
                  We operate across web engineering, mobile applications, interface design, custom
                  software, and applied artificial intelligence to convert product concepts into
                  resilient software.
                </p>
                <p>
                  Our discipline pairs product strategy and architectural clarity with everyday
                  usability—building software meant to stay reliable long after launch.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#242522]/[0.08] pt-6 font-mono text-[12px]">
                <span className="rounded-[6px] bg-[#172B25] px-3.5 py-2 text-[#F3F0E8]">
                  Founded: {COMPANY_INFO.founded}
                </span>
                <span className="rounded-[6px] border border-[#242522]/[0.12] bg-[#FAF8F3] px-3.5 py-2 text-[#242522]">
                  Anand, Gujarat &middot; Global delivery
                </span>
              </div>
            </div>

            {/* Areas of Expertise */}
            <div className="rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6 sm:p-8">
              <p className="font-mono text-[12px] text-[#C66B45]">Areas of expertise</p>
              <h3 className="mt-2 font-display text-2xl font-medium text-[#242522]">
                Full-lifecycle digital product capabilities
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-[#52544E]">
                Our disciplines span product strategy, UI/UX systems, engineering, and deployment so
                decisions remain coherent from architecture to production.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {EXPERTISE_AREAS.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2.5 rounded-[8px] border border-[#242522]/[0.08] bg-[#F3F0E8] px-3.5 py-2.5 text-xs font-medium text-[#242522]"
                  >
                    <Check strokeWidth={1.5} className="h-3.5 w-3.5 shrink-0 text-[#C66B45]" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Mission & Vision */}
      <section className="border-b border-[#242522]/[0.08] bg-[#F3F0E8] py-16 md:py-24">
        <Container>
          <SectionIntro
            index="02"
            eyebrow="Mission & vision"
            titleText="Built with purpose and directed with clarity"
            body="Every technical architecture call and interface decision aligns around long-term utility."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-7 sm:p-8">
              <div>
                <div className="flex items-center justify-between border-b border-[#242522]/[0.08] pb-4">
                  <span className="font-mono text-[12px] tabular-nums text-[#C66B45]">
                    01 &middot; Purpose
                  </span>
                  <Compass strokeWidth={1.5} className="h-4 w-4 text-[#74766E]" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-medium text-[#242522]">
                  Our mission
                </h3>
                <p className="mt-3 text-[15px] leading-7 text-[#52544E] md:text-base">
                  To make technology practical, accessible, and impactful by engineering digital
                  solutions that solve real business problems and deliver meaningful experiences to
                  users.
                </p>
              </div>
              <div className="mt-6 border-t border-[#242522]/[0.08] pt-4">
                <span className="font-mono text-[12px] text-[#74766E]">
                  Impact-driven engineering
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[14px] border border-[#242522]/[0.1] bg-[#172B25] p-7 text-[#F3F0E8] sm:p-8">
              <div>
                <div className="flex items-center justify-between border-b border-[#F3F0E8]/[0.08] pb-4">
                  <span className="font-mono text-[12px] tabular-nums text-[#C66B45]">
                    02 &middot; Horizon
                  </span>
                  <Signal strokeWidth={1.5} className="h-4 w-4 text-[#B4B8A3]" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-medium text-[#F3F0E8]">
                  Our vision
                </h3>
                <p className="mt-3 text-[15px] leading-7 text-[#B4B8A3] md:text-base">
                  To become a reliable long-term engineering partner for businesses by consistently
                  delivering resilient, scalable, and thoughtfully designed digital systems.
                </p>
              </div>
              <div className="mt-6 border-t border-[#F3F0E8]/[0.08] pt-4">
                <span className="font-mono text-[12px] text-[#B4B8A3]">
                  Enduring technical partnerships
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Working Principles */}
      <section className="border-b border-[#242522]/[0.08] bg-[#EAE5D9] py-16 md:py-24">
        <Container>
          <SectionIntro
            index="03"
            eyebrow="Working principles"
            titleText="Six commitments behind every build"
            body="Our principles govern how we scope problems, write production software, and communicate with clients."
          />

          <div className="grid overflow-hidden rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] sm:grid-cols-2 lg:grid-cols-3">
            {OPERATING_PRINCIPLES.map((principle) => (
              <article
                key={principle.n}
                className="border-b border-[#242522]/[0.08] p-6 lg:border-r lg:[&:nth-child(3n)]:border-r-0"
              >
                <span className="font-mono text-[12px] font-medium tabular-nums text-[#C66B45]">
                  {principle.n}
                </span>
                <h3 className="mt-4 font-display text-xl font-medium text-[#242522]">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-sm leading-6 text-[#52544E]">{principle.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Verified Company Track Record */}
      <section
        id="our-work"
        className="border-b border-[#242522]/[0.08] bg-[#F3F0E8] py-16 md:py-24"
      >
        <Container>
          <SectionIntro
            index="04"
            eyebrow="Verified track record"
            titleText="Client work across regions and disciplines"
            body={CLIENT_TRACK_RECORD.summary}
          />

          <div className="grid grid-cols-2 overflow-hidden rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] lg:grid-cols-4">
            {CLIENT_TRACK_RECORD.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`p-6 ${
                  idx < 3
                    ? "border-b border-[#242522]/[0.08] lg:border-b-0 lg:border-r"
                    : "border-b border-[#242522]/[0.08] sm:border-b-0"
                }`}
              >
                <div className="font-display text-3xl font-medium tabular-nums tracking-[-0.02em] text-[#172B25] md:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-2 font-mono text-[12px] text-[#C66B45]">{stat.sub}</div>
                <div className="mt-1 text-xs text-[#52544E]">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {CLIENT_TRACK_RECORD.projects.map((proj) => (
              <article
                key={proj.id}
                className="flex flex-col justify-between rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#242522]/[0.08] pb-3.5 font-mono text-[12px]">
                    <span className="text-[#74766E]">{proj.location}</span>
                    <span
                      className={`rounded-[4px] px-2 py-0.5 text-[11px] font-medium ${
                        proj.status === "Completed"
                          ? "bg-[#172B25] text-[#F3F0E8]"
                          : "bg-[#C66B45] text-[#FAF8F3]"
                      }`}
                    >
                      {proj.status}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-medium text-[#242522]">
                    {proj.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-6 text-[#52544E]">{proj.description}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#242522]/[0.08] pt-4 font-mono text-[12px]">
                  <span className="tabular-nums text-[#74766E]">Project {proj.id}</span>
                  <span className="rounded-[4px] bg-[#EAE5D9] px-2.5 py-0.5 text-[11px] text-[#172B25]">
                    {proj.tag}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. Founders & Leadership */}
      <section className="border-b border-[#242522]/[0.08] bg-[#EAE5D9] py-16 md:py-24">
        <Container>
          <SectionIntro
            index="05"
            eyebrow="Founders & leadership"
            titleText="The people building Velnix"
            body="Our founding team leads strategy, design, mobile, systems architecture, and AI with direct hands-on involvement."
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FOUNDERS.map((person, index) => (
              <div
                key={person.name}
                className="flex items-center gap-4 rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[8px] bg-[#172B25] font-display text-xl font-medium text-[#F3F0E8]">
                  {person.mark}
                </div>

                <div>
                  <span className="font-mono text-[12px] tabular-nums text-[#C66B45]">
                    0{index + 1} &middot; {person.role}
                  </span>
                  <h3 className="mt-0.5 font-display text-lg font-medium text-[#242522]">
                    {person.name}
                  </h3>
                </div>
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
