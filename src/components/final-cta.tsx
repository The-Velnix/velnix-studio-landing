import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function FinalCtaSection({
  eyebrow = "Start Your Project",
  title = "Have something ambitious in mind?",
  subtitle = "Let's turn it into something real.",
  ctaLabel = "Start a Conversation",
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-t border-white/[0.08] bg-[#080B12] py-24 md:py-32">
      {/* Ambient Brand Gradients: Deep Purple (#1A0285) + Deep Teal (#1F727E) */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_50%,rgba(26,2,133,0.45),rgba(31,114,126,0.14)_50%,transparent_78%)]" />
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-45 [mask-image:radial-gradient(circle_at_center,black_30%,transparent_80%)]" />

      {/* Subtle Orbital Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07] md:h-[580px] md:w-[580px]"
      >
        <div
          className="absolute inset-8 rounded-full border border-dashed border-[#46D1BF]/25"
          style={{ animation: reduce ? "none" : "hero-orbit 80s linear infinite" }}
        >
          <span className="absolute -top-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#00FFC6] shadow-[0_0_16px_#00FFC6]" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-[#101722]/70 p-8 text-center shadow-[0_32px_80px_rgba(0,0,0,0.5)] backdrop-blur-2xl sm:p-14"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#46D1BF]/25 bg-[#080B12]/80 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#46D1BF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00FFC6]" />
            <span>{eyebrow}</span>
          </div>

          <h2 className="mt-6 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[1.0] tracking-[-0.04em] text-[#F5F7FA]">
            {title}
          </h2>

          <p className="mt-4 font-accent text-2xl italic text-[#46D1BF] sm:text-3xl">{subtitle}</p>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#A6B0BD] sm:text-base">
            Share the context you have—an early product idea, an AI workflow, or an existing system
            that needs stronger architecture. A team member will respond directly within two
            business days.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[#00FFC6] px-7 text-sm font-semibold text-[#080B12] shadow-[0_12px_32px_rgba(0,255,198,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#46D1BF]"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href="mailto:hello@thevelnix.com"
              className="inline-flex h-12 items-center rounded-full border border-white/15 bg-[#080B12]/70 px-6 text-sm font-medium text-[#F5F7FA] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#46D1BF]/60 hover:text-[#00FFC6]"
            >
              hello@thevelnix.com
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
