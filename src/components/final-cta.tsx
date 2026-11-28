import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { COMPANY_INFO } from "@/lib/velnix-data";
import { Eyebrow } from "@/components/section";
import { Container } from "@/components/site-shell";

export function FinalCtaSection({
  eyebrow = "Next chapter",
  title = "Have something ambitious in mind?",
  subtitle = "Let's turn your next big idea into something real",
  description = "Share what you have in mind—whether a zero-to-one product build, an applied AI pipeline, or an existing system ready for focused engineering.",
  ctaLabel = "Start a project",
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  ctaLabel?: string;
}) {
  return (
    <section className="border-t border-[#242522]/[0.08] bg-[#172B25] py-20 text-[#F3F0E8] md:py-24">
      <Container>
        <div className="grid overflow-hidden rounded-[18px] border border-[#F3F0E8]/[0.1] bg-[#11211C] lg:grid-cols-[1.2fr_0.8fr]">
          {/* Left Statement */}
          <div className="border-b border-[#F3F0E8]/[0.08] p-8 sm:p-12 lg:border-b-0 lg:border-r lg:p-14">
            <Eyebrow tone="dark">{eyebrow}</Eyebrow>

            <h2 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#F3F0E8]">
              {title}
            </h2>

            {subtitle && (
              <p className="mt-3 font-accent text-2xl text-[#C66B45] sm:text-3xl">{subtitle}</p>
            )}

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#B4B8A3] sm:text-base">
              {description}
            </p>
          </div>

          {/* Right Direct Action Panel */}
          <div className="flex flex-col justify-between p-8 sm:p-12 lg:p-14">
            <div className="space-y-6">
              <div>
                <p className="font-mono text-[12px] text-[#B4B8A3]">Direct response</p>
                <p className="mt-1.5 text-sm font-medium text-[#F3F0E8]">
                  Reviewed directly by our founders within two business days.
                </p>
              </div>

              <div className="border-t border-[#F3F0E8]/[0.08] pt-5">
                <p className="font-mono text-[12px] text-[#B4B8A3]">Studio email</p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="mt-1.5 inline-flex items-center gap-1.5 font-display text-xl font-medium text-[#F3F0E8] transition-colors duration-150 hover:text-[#C66B45]"
                >
                  {COMPANY_INFO.email}
                  <ArrowUpRight strokeWidth={1.5} className="h-4 w-4 text-[#C66B45]" />
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                to="/contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[#C66B45] px-5 text-sm font-medium text-[#FAF8F3] transition-colors duration-150 hover:bg-[#B05A36]"
              >
                <span>{ctaLabel}</span>
                <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
              </Link>
              <Link
                to="/work"
                className="inline-flex h-12 items-center justify-center rounded-[8px] border border-[#F3F0E8]/[0.16] bg-transparent px-5 text-sm font-medium text-[#F3F0E8] transition-colors duration-150 hover:bg-[#F3F0E8]/[0.08]"
              >
                Explore selected work
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
