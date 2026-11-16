import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";

interface ButtonColorfulProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
}

export function ButtonColorful({
  className,
  label = "Start a Project",
  href,
  variant = "primary",
  ...props
}: ButtonColorfulProps) {
  const isPrimary = variant === "primary";
  const isSecondary = variant === "secondary";

  const content: ReactNode = (
    <span className="relative z-10 flex items-center justify-center gap-2.5">
      <span>{label}</span>
      <svg
        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
        />
      </svg>
    </span>
  );

  const isLocal =
    href && href.startsWith("/") && !href.startsWith("/#") && !href.startsWith("http");

  return (
    <Button
      asChild={Boolean(href)}
      className={cn(
        "group relative h-12 overflow-hidden rounded-full px-6 text-sm font-semibold tracking-[-0.01em] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer",
        isPrimary &&
          "border border-[#00FFC6]/40 bg-[#00FFC6] text-[#080B12] hover:bg-[#46D1BF] hover:border-[#46D1BF] shadow-[0_10px_30px_rgba(0,255,198,0.16)] hover:shadow-[0_14px_34px_rgba(70,209,191,0.24)]",
        isSecondary &&
          "border border-white/15 bg-[#101722]/90 text-[#F5F7FA] backdrop-blur-md hover:border-[#46D1BF]/60 hover:bg-[#151E2D] hover:text-[#00FFC6]",
        !isPrimary &&
          !isSecondary &&
          "border border-transparent bg-transparent text-[#F5F7FA] hover:text-[#00FFC6]",
        className,
      )}
      {...props}
    >
      {href ? isLocal ? <Link to={href}>{content}</Link> : <a href={href}>{content}</a> : content}
    </Button>
  );
}
