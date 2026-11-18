import { createFileRoute, Link, notFound } from "@tanstack/react-router";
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
      { title: `${loaderData?.title ?? "Field note"} | Velnix` },
      {
        name: "description",
        content: loaderData?.dek ?? "Product and engineering notes from Velnix.",
      },
    ],
  }),
  component: BlogArticlePage,
});

function BlogArticlePage() {
  const article = Route.useLoaderData();
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== article.slug).slice(0, 2);

  return (
    <main className="min-h-screen bg-[#F3F0E8] text-[#242522]">
      <SiteHeader />

      <article>
        {/* Header */}
        <header className="border-b border-[#242522]/[0.08] bg-[#F3F0E8] pt-32 pb-16 md:pt-36 md:pb-24">
          <Container className="max-w-[960px]">
            <Link
              to="/blog"
              className="mb-8 inline-flex items-center gap-2 font-mono text-[12px] text-[#52544E] transition-colors duration-150 hover:text-[#C66B45]"
            >
              <ArrowLeft strokeWidth={1.5} className="h-3.5 w-3.5" />
              <span>All insights</span>
            </Link>

            <Eyebrow>{article.tag}</Eyebrow>

            <h1 className="mt-4 font-display text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#242522]">
              {article.title}
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-7 text-[#172B25] sm:text-xl">
              {article.dek}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#242522]/[0.08] pt-5 font-mono text-[12px] tabular-nums text-[#52544E]">
              <span>{article.date}</span>
              <span className="flex items-center gap-1.5 text-[#C66B45]">
                <Clock strokeWidth={1.5} className="h-3.5 w-3.5" />
                {article.readFull}
              </span>
            </div>
          </Container>
        </header>

        {/* Article Body */}
        <div className="border-b border-[#242522]/[0.08] bg-[#FAF8F3] py-16 md:py-24">
          <Container className="max-w-[820px]">
            <div className="space-y-12">
              {article.sections.map(([heading, paragraphs], idx) => (
                <section key={heading}>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[12px] font-medium tabular-nums text-[#C66B45]">
                      0{idx + 1}
                    </span>
                    <span className="h-px w-6 bg-[#242522]/[0.14]" />
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.02em] text-[#242522] sm:text-3xl">
                    {heading}
                  </h2>
                  <div className="mt-4 space-y-5">
                    {paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-base leading-7 text-[#52544E]">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {/* Inline Callout */}
            <div className="mt-16 rounded-[14px] border border-[#242522]/[0.1] bg-[#172B25] p-8 text-[#F3F0E8]">
              <p className="font-mono text-[12px] text-[#C66B45]">Apply this discipline</p>
              <p className="mt-2 font-display text-2xl font-medium text-[#F3F0E8] sm:text-3xl">
                Need senior engineering applied directly to your product?
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-[8px] bg-[#C66B45] px-5 text-sm font-medium text-[#FAF8F3] transition-colors duration-150 hover:bg-[#B05A36]"
              >
                <span>Start a project</span>
                <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
              </Link>
            </div>
          </Container>
        </div>

        {/* Related Articles */}
        <section className="bg-[#EAE5D9] py-16 md:py-20">
          <Container className="max-w-[960px]">
            <p className="font-mono text-[12px] text-[#172B25]">Continue reading</p>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  to="/blog/$slug"
                  params={{ slug: rel.slug }}
                  className="group rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6 transition-colors duration-150 hover:border-[#C66B45]"
                >
                  <span className="font-mono text-[12px] text-[#C66B45]">
                    {rel.tag} &middot; {rel.read}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-medium text-[#242522] transition-colors duration-150 group-hover:text-[#172B25]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#52544E]">{rel.excerpt}</p>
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
