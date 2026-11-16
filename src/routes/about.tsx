import { createFileRoute } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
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
      { title: "About Us | The Velnix" },
      {
        name: "description",
        content:
          "The Velnix is a technology company focused on building modern, scalable digital solutions for businesses and users. Founded 1 June 2026.",
      },
      { property: "og:title", content: "About Us | The Velnix" },
      {
        property: "og:description",
        content:
          "Building Scalable IT Solutions for Tomorrow. The Velnix turns ideas into practical products and scalable digital experiences.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const reduce = useReducedMotion();

  return (
    <main className="min-h-screen bg-[#080B12] text-[#F5F7FA]">
      <SiteHeader />

      {/* 1. Introduction to The Velnix */}
      <section className="relative overflow-hidden border-b border-white/[0.08] pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-55 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        <div className="pointer-events-none absolute -left-28 top-0 h-[440px] w-[440px] rounded-full bg-[#1A0285]/45 blur-[130px]" />
        <div className="pointer-events-none absolute -right-24 top-12 h-[380px] w-[380px] rounded-full bg-[#1F727E]/30 blur-[130px]" />

        <Container className="relative z-10">
          <div className="max-w-4xl">
            <Eyebrow index="About">About The Velnix</Eyebrow>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 font-display text-[clamp(2.5rem,5.8vw,4.9rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[#F5F7FA]"
            >
              Building Scalable IT Solutions{" "}
              <span className="block bg-gradient-to-r from-[#46D1BF] via-[#359CBB] to-[#00FFC6] bg-clip-text text-transparent">
                for Tomorrow.
              </span>
            </motion.h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#A6B0BD] sm:text-lg">
              The Velnix is a technology company focused on creating modern, scalable, and
              meaningful digital solutions that help businesses turn ideas into practical products
              and experiences.
            </p>
          </div>
        </Container>
      </section>

      {/* 2. Company Identity & Foundation + 4. Areas of Expertise */}
      <section className="border-b border-white/[0.08] bg-[#101722]/40 py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <Eyebrow index="01">Identity &amp; Foundation</Eyebrow>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.035em] text-[#F5F7FA] md:text-5xl">
                Who We Are
              </h2>
              <div className="mt-6 space-y-5 text-[15px] leading-8 text-[#A6B0BD] md:text-base">
                <p>
                  The Velnix is a technology company founded on{" "}
                  <strong className="font-semibold text-[#F5F7FA]">{COMPANY_INFO.founded}</strong>,
                  focused on building digital solutions that solve real-world business problems.
                </p>
                <p>
                  We work across web, mobile, software, design, AI, and other modern technologies to
                  transform ideas into reliable and scalable digital experiences.
                </p>
                <p>
                  Our approach combines technology, design, and business understanding to create
                  solutions that are practical, user-focused, and built for long-term growth.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                <span className="rounded-full border border-[#46D1BF]/30 bg-[#080B12] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#00FFC6]">
                  Founded: {COMPANY_INFO.founded}
                </span>
                <span className="rounded-full border border-white/10 bg-[#080B12] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6B0BD]">
                  Anand, Gujarat &bull; Global Delivery
                </span>
              </div>
            </div>

            {/* 4. Areas of Expertise */}
            <div className="rounded-3xl border border-white/10 bg-[#0C111B]/95 p-7 shadow-xl sm:p-9">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#46D1BF]">
                Areas of Expertise
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F5F7FA]">
                Full-lifecycle digital product capabilities.
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#A6B0BD]">
                Our areas of expertise cover the complete digital product development lifecycle,
                ensuring no gaps between strategy, design, and production.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {EXPERTISE_AREAS.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#101722]/75 px-3.5 py-2.5 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#46D1BF]/40"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#00FFC6]" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Mission & Vision */}
      <section className="border-b border-white/[0.08] py-20 md:py-28">
        <Container>
          <SectionIntro
            index="02"
            eyebrow="Mission & Vision"
            titleText="Built with purpose. Directed with clarity."
            body="We align every technical and creative effort with our overarching mission and long-term vision."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#101722]/65 p-8 sm:p-10 transition-colors hover:border-[#46D1BF]/45"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00FFC6]">
                    01 / Purpose
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#080B12] text-[#46D1BF]">
                    <Compass className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="mt-6 font-display text-3xl font-semibold text-[#F5F7FA]">
                  Our Mission
                </h3>
                <p className="mt-4 text-[15px] leading-8 text-[#A6B0BD] md:text-base">
                  To make technology practical, accessible, and impactful by creating digital
                  solutions that solve real business problems and deliver meaningful experiences to
                  users.
                </p>
              </div>
              <div className="mt-8 border-t border-white/[0.07] pt-5">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A6B0BD]/70">
                  Impact-driven technology
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#101722]/65 p-8 sm:p-10 transition-colors hover:border-[#46D1BF]/45"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00FFC6]">
                    02 / Horizon
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#080B12] text-[#46D1BF]">
                    <Signal className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="mt-6 font-display text-3xl font-semibold text-[#F5F7FA]">
                  Our Vision
                </h3>
                <p className="mt-4 text-[15px] leading-8 text-[#A6B0BD] md:text-base">
                  To become a trusted technology partner for businesses by continuously creating
                  innovative, reliable, and scalable digital solutions.
                </p>
              </div>
              <div className="mt-8 border-t border-white/[0.07] pt-5">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A6B0BD]/70">
                  Scalable partnerships
                </span>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 5. Company Philosophy & 6. Working Principles */}
      <section className="border-b border-white/[0.08] bg-[#101722]/35 py-20 md:py-28">
        <Container>
          <SectionIntro
            index="03"
            eyebrow="Company Philosophy & Principles"
            titleText="A small team. A serious approach to building technology."
            body="Our operating principles guide every product decision, technical architecture choice, and client interaction."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OPERATING_PRINCIPLES.map((principle, idx) => (
              <motion.article
                key={principle.n}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="rounded-2xl border border-white/[0.08] bg-[#0C111B]/95 p-7 transition-colors hover:border-[#46D1BF]/45"
              >
                <span className="font-mono text-xs font-semibold text-[#00FFC6]">
                  {principle.n}
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold text-[#F5F7FA]">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#A6B0BD]">{principle.description}</p>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. Verified Company Track Record */}
      <section id="our-work" className="border-b border-white/[0.08] py-20 md:py-28">
        <Container>
          <SectionIntro
            index="04"
            eyebrow="Verified Track Record"
            titleText="Client experience across regions and disciplines."
            body={CLIENT_TRACK_RECORD.summary}
          />

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {CLIENT_TRACK_RECORD.stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="rounded-2xl border border-white/[0.08] bg-[#101722]/75 p-6 text-center"
              >
                <div className="font-display text-4xl font-semibold tracking-tight text-[#F5F7FA] md:text-5xl">
                  {stat.value}
                </div>
                <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#00FFC6]">
                  {stat.sub}
                </div>
                <div className="mt-1 text-xs text-[#A6B0BD]">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CLIENT_TRACK_RECORD.projects.map((proj, idx) => (
              <motion.article
                key={proj.id}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#101722]/65 p-7 transition-colors hover:border-[#46D1BF]/45"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-white/10 bg-[#080B12] px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-[#A6B0BD]">
                      Client Location: {proj.location}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[9px] uppercase tracking-wider ${
                        proj.status === "Completed"
                          ? "border border-[#46D1BF]/30 bg-[#46D1BF]/10 text-[#00FFC6]"
                          : "border border-amber-400/30 bg-amber-400/10 text-amber-300"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          proj.status === "Completed"
                            ? "bg-[#00FFC6]"
                            : "bg-amber-400 animate-pulse"
                        }`}
                      />
                      {proj.status}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-[#F5F7FA]">
                    {proj.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#A6B0BD]">{proj.description}</p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/[0.07] pt-5">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#A6B0BD]/60">
                    Project {proj.id}
                  </span>
                  <span className="rounded-full border border-white/10 bg-[#080B12] px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-[#46D1BF]">
                    {proj.tag}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. Founders & Leadership */}
      <section className="border-b border-white/[0.08] bg-[#101722]/35 py-20 md:py-28">
        <Container>
          <SectionIntro
            index="05"
            eyebrow="Founders & Leadership"
            titleText="Meet the People Behind The Velnix"
            body="Our founders lead strategy, design, mobile, systems, and intelligent applications with direct hands-on ownership."
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FOUNDERS.map((person, index) => (
              <motion.div
                key={person.name}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className="group flex flex-col items-center rounded-3xl border border-white/[0.08] bg-[#0C111B]/95 p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#46D1BF]/50"
              >
                <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#1A0285]/55 via-[#101722] to-[#1F727E]/45">
                  <div className="absolute inset-0 grid-bg opacity-50" />
                  <span className="relative font-accent text-4xl italic text-[#00FFC6] transition-transform duration-500 group-hover:scale-105">
                    {person.mark}
                  </span>
                  <span className="absolute right-2.5 top-2 font-mono text-[8px] tracking-widest text-[#A6B0BD]/70">
                    0{index + 1}
                  </span>
                </div>

                <div className="mt-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#46D1BF]">
                    {person.role}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#F5F7FA]">
                    {person.name}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. Final CTA */}
      <FinalCtaSection />
      <SiteFooter />
    </main>
  );
}
