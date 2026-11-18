import type { ReactNode } from "react";

export function Eyebrow({
  children,
  index,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  index?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const isDark = tone === "dark";

  return (
    <div
      className={`inline-flex items-center gap-2 font-mono text-[12px] leading-4 ${
        isDark ? "text-[#B4B8A3]" : "text-[#74766E]"
      } ${className}`}
    >
      {index && (
        <span
          className={`tabular-nums font-medium ${isDark ? "text-[#F3F0E8]" : "text-[#242522]"}`}
        >
          {index} &middot;
        </span>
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
  tone = "light",
  className = "",
}: {
  eyebrow: string;
  index?: string;
  title?: ReactNode;
  titleText?: string;
  body?: string;
  action?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const isDark = tone === "dark";

  return (
    <div
      className={`mb-12 grid gap-8 border-b pb-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end ${
        isDark ? "border-[#F3F0E8]/[0.08]" : "border-[#242522]/[0.08]"
      } ${className}`}
    >
      <div>
        <Eyebrow index={index} tone={tone}>
          {eyebrow}
        </Eyebrow>
        <h2
          className={`mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.06] tracking-[-0.025em] ${
            isDark ? "text-[#F3F0E8]" : "text-[#242522]"
          }`}
        >
          {titleText ?? title}
        </h2>
      </div>
      {(body || action) && (
        <div
          className={`flex flex-col items-start gap-4 lg:border-l lg:pl-8 ${
            isDark ? "border-[#F3F0E8]/[0.08]" : "border-[#242522]/[0.08]"
          }`}
        >
          {body && (
            <p className={`text-[15px] leading-6 ${isDark ? "text-[#B4B8A3]" : "text-[#52544E]"}`}>
              {body}
            </p>
          )}
          {action}
        </div>
      )}
    </div>
  );
}
