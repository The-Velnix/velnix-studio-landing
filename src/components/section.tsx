import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function Eyebrow({
  children,
  index,
  invert = false,
  className = "",
}: {
  children: ReactNode;
  index?: string;
  invert?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] ${
        invert ? "text-[#080B12]/70" : "text-[#46D1BF]"
      } ${className}`}
    >
      <span
        className={`inline-block h-1.5 w-1.5 rounded-full ${
          invert ? "bg-[#080B12]" : "bg-[#00FFC6]"
        }`}
      />
      {index && (
        <span className={invert ? "text-[#080B12]/50" : "text-[#A6B0BD]/60"}>{index} /</span>
      )}
      <span>{children}</span>
    </div>
  );
}

export function SectionIntro({
  eyebrow,
  index,
  title,
  titleText,
  body,
  action,
  className = "",
}: {
  eyebrow: string;
  index?: string;
  title?: ReactNode;
  titleText?: string;
  body?: string;
  action?: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px", amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-14 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between ${className}`}
    >
      <div className="max-w-3xl">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h2 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[#F5F7FA]">
          {titleText ?? title}
        </h2>
      </div>
      {(body || action) && (
        <div className="flex max-w-md flex-col items-start gap-5 lg:items-start">
          {body && <p className="text-[15px] leading-7 text-[#A6B0BD] md:text-base">{body}</p>}
          {action}
        </div>
      )}
    </motion.div>
  );
}
