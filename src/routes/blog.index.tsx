import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { useState } from "react";
import { FinalCtaSection } from "@/components/final-cta";
import { Eyebrow } from "@/components/section";
import { Container, SiteFooter, SiteHeader } from "@/components/site-shell";
import { BLOG_POSTS } from "@/lib/velnix-data";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Insights & Field Notes | The Velnix Blog" },
      {
        name: "description",
        content:
          "Practical notes on product strategy, AI systems, engineering and shipping dependable software.",
      },
    ],
  }),
  component: BlogIndexPage,
});

function BlogIndexPage() {
  const reduce = useReducedMotion();
  const [activeTag, setActiveTag] = useState<string>("All");
  const tags = ["All", ...Array.from(new Set(BLOG_POSTS.map((p) => p.tag)))];

  const [featured, ...rest] = BLOG_POSTS;
  const filteredPosts = activeTag === "All" ? rest : BLOG_POSTS.filter((p) => p.tag === activeTag);

  return (
    <main className="min-h-screen bg-[#080B12] text-[#F5F7FA]">
      <SiteHeader />

      {/* Editorial Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.08] pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-55 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        <div className="pointer-events-none absolute right-1/4 top-0 h-80 w-80 rounded-full bg-[#1A0285]/40 blur-[130px]" />

        <Container className="relative z-10">
          <Eyebrow index="Blog">Field Notes &amp; Perspectives</Eyebrow>
          <div className="mt-5 grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.6rem,6vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#F5F7FA]"
            >
              Ideas worth{" "}
              <span className="font-accent italic font-normal text-[#46D1BF]">thinking about.</span>
            </motion.h1>
            <p className="max-w-md text-sm leading-7 text-[#A6B0BD] sm:text-base">
              Practical thinking on product scoping, dependable AI systems, leadership decisions,
              and the engineering habits that ship software to production.
            </p>
          </div>
        </Container>
      </section>

      {/* Featured Lead Article */}
      <section className="border-b border-white/[0.08] bg-[#101722]/35 py-16 md:py-20">
        <Container>
          {activeTag === "All" && (
            <Link
              to="/blog/$slug"
              params={{ slug: featured.slug }}
              className="group mb-12 grid overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#101722] via-[#0C111B] to-[#080B12] transition-all duration-300 hover:border-[#00FFC6]/45 lg:grid-cols-[0.95fr_1.05fr]"
            >
              <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden border-b border-white/[0.08] bg-gradient-to-br from-[#1A0285]/55 via-[#101722] to-[#1F727E]/35 p-8 lg:border-b-0 lg:border-r lg:p-10">
                <div className="absolute inset-0 grid-bg opacity-45" />
                <span className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full border border-[#00FFC6]/30 bg-[#080B12]/70 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#00FFC6]">
                  Featured / {featured.tag}
                </span>
                <span className="relative z-10 mt-8 font-accent text-[7rem] font-normal italic leading-none text-white/15 transition-transform duration-500 group-hover:scale-105">
                  01
                </span>
              </div>

              <div className="flex flex-col justify-between p-8 md:p-12">
                <div>
                  <div className="flex flex-wrap items-center gap-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A6B0BD]">
                    <span>{featured.date}</span>
                    <span className="flex items-center gap-1.5 text-[#46D1BF]">
                      <Clock className="h-3.5 w-3.5" />
                      {featured.read}
                    </span>
                  </div>
                  <h2 className="mt-6 font-display text-3xl font-semibold leading-tight tracking-tight text-[#F5F7FA] transition-colors group-hover:text-[#00FFC6] md:text-4xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-[#A6B0BD] sm:text-base">
                    {featured.excerpt}
                  </p>
                </div>

                <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#00FFC6]">
                  <span>Read field note</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </Link>
          )}

          {/* Category Filter Pills */}
          <div className="mb-8 flex flex-wrap gap-2">
            {tags.map((tag) => {
              const active = activeTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setActiveTag(tag)}
                  className={`rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-all cursor-pointer ${
                    active
                      ? "bg-[#00FFC6] font-semibold text-[#080B12]"
                      : "border border-white/10 bg-[#101722] text-[#A6B0BD] hover:border-[#46D1BF]/50 hover:text-[#F5F7FA]"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          {/* Editorial Articles Grid */}
          <div className="grid gap-5 md:grid-cols-2">
            {filteredPosts.map((post, idx) => (
              <motion.article
                key={post.slug}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#0C111B]/95 p-7 transition-all duration-300 hover:border-[#46D1BF]/45 sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#46D1BF]">
                      {post.tag}
                    </span>
                    <span className="font-accent text-3xl italic text-white/25">{post.number}</span>
                  </div>
                  <h2 className="mt-8 font-display text-2xl font-semibold leading-snug tracking-tight text-[#F5F7FA] transition-colors group-hover:text-[#00FFC6] sm:text-3xl">
                    <Link to="/blog/$slug" params={{ slug: post.slug }}>
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-[#A6B0BD]">{post.excerpt}</p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A6B0BD]/75">
                    {post.date} &bull; {post.read}
                  </span>
                  <Link
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                    aria-label={`Read ${post.title}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#101722] text-[#F5F7FA] transition-all group-hover:border-[#00FFC6] group-hover:bg-[#00FFC6] group-hover:text-[#080B12]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      <FinalCtaSection
        eyebrow="Have A Harder Question?"
        title="Let's discuss the next move."
        subtitle="Turn engineering uncertainty into a clear delivery plan."
        ctaLabel="Discuss a Project"
      />
      <SiteFooter />
    </main>
  );
}
