import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { FinalCtaSection } from "@/components/final-cta";
import { Eyebrow } from "@/components/section";
import { Container, SiteFooter, SiteHeader } from "@/components/site-shell";
import { BLOG_POSTS } from "@/lib/velnix-data";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = BLOG_POSTS.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Field Note"} | The Velnix` },
      {
        name: "description",
        content: loaderData?.dek ?? "Product and engineering notes from The Velnix.",
      },
    ],
  }),
  component: BlogArticlePage,
});

function BlogArticlePage() {
  const article = Route.useLoaderData();
  const reduce = useReducedMotion();
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== article.slug).slice(0, 2);

  return (
    <main className="min-h-screen bg-[#080B12] text-[#F5F7FA]">
      <SiteHeader />

      <article>
        {/* Header */}
        <header className="relative overflow-hidden border-b border-white/[0.08] pt-32 pb-16 md:pt-40 md:pb-24">
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
          <div className="pointer-events-none absolute left-1/3 top-0 h-80 w-80 rounded-full bg-[#1A0285]/40 blur-[130px]" />

          <Container className="relative z-10 max-w-[960px]">
            <Link
              to="/blog"
              className="mb-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6B0BD] transition-colors hover:text-[#00FFC6]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All field notes</span>
            </Link>

            <Eyebrow>{article.tag}</Eyebrow>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mt-5 font-display text-[clamp(2.2rem,5.2vw,4.4rem)] font-semibold leading-[1.0] tracking-[-0.04em] text-[#F5F7FA]"
            >
              {article.title}
            </motion.h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#A6B0BD] sm:text-lg">
              {article.dek}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6B0BD]/80">
              <span>{article.date}</span>
              <span className="flex items-center gap-1.5 text-[#46D1BF]">
                <Clock className="h-3.5 w-3.5" />
                {article.readFull}
              </span>
            </div>
          </Container>
        </header>

        {/* Article Body */}
        <div className="border-b border-white/[0.08] py-16 md:py-24">
          <Container className="max-w-[820px]">
            <div className="space-y-14">
              {article.sections.map(([heading, paragraphs], idx) => (
                <section key={heading}>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-[#00FFC6]">0{idx + 1}</span>
                    <span className="h-px w-6 bg-white/15" />
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F5F7FA] sm:text-3xl">
                    {heading}
                  </h2>
                  <div className="mt-4 space-y-5">
                    {paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-base leading-8 text-[#A6B0BD]">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {/* Inline Callout */}
            <div className="mt-16 rounded-3xl border border-white/10 bg-gradient-to-br from-[#1A0285]/40 via-[#101722] to-[#1F727E]/25 p-8 sm:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#46D1BF]">
                Apply This Thinking
              </p>
              <p className="mt-3 font-display text-2xl font-semibold text-[#F5F7FA] sm:text-3xl">
                Need this engineering rigor applied to your product?
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-[#00FFC6] px-6 text-sm font-semibold text-[#080B12] transition-all hover:-translate-y-0.5 hover:bg-[#46D1BF]"
              >
                <span>Discuss the project</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Container>
        </div>

        {/* Related Articles */}
        <section className="bg-[#101722]/30 py-16 md:py-20">
          <Container className="max-w-[960px]">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#46D1BF]">
              Continue Reading
            </p>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  to="/blog/$slug"
                  params={{ slug: rel.slug }}
                  className="group rounded-2xl border border-white/[0.08] bg-[#0C111B] p-6 transition-colors hover:border-[#46D1BF]/50"
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#46D1BF]">
                    {rel.tag} &bull; {rel.read}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#F5F7FA] transition-colors group-hover:text-[#00FFC6]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#A6B0BD]">{rel.excerpt}</p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      </article>

      <FinalCtaSection />
      <SiteFooter />
    </main>
  );
}
