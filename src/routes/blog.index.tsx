import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock } from "lucide-react";
import { useState } from "react";
import { FinalCtaSection } from "@/components/final-cta";
import { Eyebrow } from "@/components/section";
import { Container, SiteFooter, SiteHeader } from "@/components/site-shell";
import { BLOG_POSTS } from "@/lib/velnix-data";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Insights & field notes | Velnix" },
      {
        name: "description",
        content:
          "Practical engineering notes on product strategy, AI systems, architecture decisions, and shipping dependable software.",
      },
    ],
  }),
  component: BlogIndexPage,
});

function BlogIndexPage() {
  const [activeTag, setActiveTag] = useState<string>("All");
  const tags = ["All", ...Array.from(new Set(BLOG_POSTS.map((p) => p.tag)))];

  const [featured, ...rest] = BLOG_POSTS;
  const filteredPosts = activeTag === "All" ? rest : BLOG_POSTS.filter((p) => p.tag === activeTag);

  return (
    <main className="min-h-screen bg-[#F3F0E8] text-[#242522]">
      <SiteHeader />

      {/* Editorial Hero */}
      <section className="border-b border-[#242522]/[0.08] bg-[#F3F0E8] pt-32 pb-16 md:pt-36 md:pb-24">
        <Container>
          <Eyebrow index="Insights">Field notes &amp; perspectives</Eyebrow>
          <div className="mt-4 grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <h1 className="font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#242522]">
              Engineering notes worth thinking over
            </h1>
            <p className="max-w-md text-sm leading-7 text-[#52544E] sm:text-base">
              Practical perspectives on MVP scope, grounded AI systems, architecture trade-offs, and
              habits that ship production software cleanly.
            </p>
          </div>
        </Container>
      </section>

      {/* Featured Lead Issue + Articles Grid */}
      <section className="bg-[#EAE5D9] py-16 md:py-24">
        <Container>
          {activeTag === "All" && (
            <Link
              to="/blog/$slug"
              params={{ slug: featured.slug }}
              className="group mb-10 grid overflow-hidden rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] transition-colors duration-150 hover:border-[#C66B45] lg:grid-cols-[0.8fr_1.2fr]"
            >
              <div className="flex min-h-[220px] flex-col justify-between border-b border-[#242522]/[0.08] bg-[#172B25] p-8 text-[#F3F0E8] lg:border-b-0 lg:border-r lg:p-10">
                <span className="inline-flex w-fit rounded-[6px] border border-[#F3F0E8]/[0.16] bg-[#11211C] px-3 py-1 font-mono text-[12px] text-[#C66B45]">
                  Featured &middot; {featured.tag}
                </span>
                <span className="mt-8 font-display text-6xl font-medium tabular-nums leading-none text-[#B4B8A3]/40">
                  01
                </span>
              </div>

              <div className="flex flex-col justify-between p-8 md:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-5 font-mono text-[12px] tabular-nums text-[#52544E]">
                    <span>{featured.date}</span>
                    <span className="flex items-center gap-1.5 text-[#C66B45]">
                      <Clock strokeWidth={1.5} className="h-3.5 w-3.5" />
                      {featured.read}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-medium leading-snug tracking-[-0.02em] text-[#242522] transition-colors duration-150 group-hover:text-[#172B25] md:text-3xl">
                    {featured.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-[#52544E] sm:text-base">
                    {featured.excerpt}
                  </p>
                </div>

                <div className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#172B25] group-hover:text-[#C66B45]">
                  <span>Read field note</span>
                  <ArrowUpRight strokeWidth={1.5} className="h-4 w-4 text-[#C66B45]" />
                </div>
              </div>
            </Link>
          )}

          {/* Category Filter Buttons */}
          <div className="mb-8 flex flex-wrap gap-2">
            {tags.map((tag) => {
              const active = activeTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setActiveTag(tag)}
                  className={`cursor-pointer rounded-[8px] border px-4 py-2 font-mono text-[12px] transition-colors duration-150 ${
                    active
                      ? "border-[#172B25] bg-[#172B25] font-medium text-[#F3F0E8]"
                      : "border-[#242522]/[0.12] bg-[#FAF8F3] text-[#52544E] hover:border-[#C66B45] hover:text-[#242522]"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          {/* Editorial Articles Grid */}
          <div className="grid gap-6 md:grid-cols-2">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6 transition-colors duration-150 hover:border-[#C66B45] sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between border-b border-[#242522]/[0.08] pb-3.5 font-mono text-[12px]">
                    <span className="text-[#C66B45]">{post.tag}</span>
                    <span className="tabular-nums text-[#74766E]">{post.number}</span>
                  </div>
                  <h2 className="mt-6 font-display text-2xl font-medium leading-snug tracking-[-0.02em] text-[#242522] transition-colors duration-150 group-hover:text-[#172B25]">
                    <Link to="/blog/$slug" params={{ slug: post.slug }}>
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-[#52544E]">{post.excerpt}</p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#242522]/[0.08] pt-4">
                  <span className="font-mono text-[12px] tabular-nums text-[#74766E]">
                    {post.date} &middot; {post.read}
                  </span>
                  <Link
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                    aria-label={`Read ${post.title}`}
                    className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#242522]/[0.12] bg-[#F3F0E8] text-[#242522] transition-colors duration-150 group-hover:border-[#C66B45] group-hover:bg-[#C66B45] group-hover:text-[#FAF8F3]"
                  >
                    <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <FinalCtaSection
        eyebrow="Have a harder question"
        title="Let's discuss the next move"
        subtitle="Turn engineering uncertainty into a clear delivery plan"
        ctaLabel="Discuss a project"
      />
      <SiteFooter />
    </main>
  );
}
