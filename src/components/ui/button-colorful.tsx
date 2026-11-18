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
        "group relative h-11 overflow-hidden rounded-[8px] px-5 text-sm font-medium transition-colors duration-150 cursor-pointer",
        isPrimary &&
          "border border-[#C66B45] bg-[#C66B45] text-[#FAF8F3] hover:bg-[#B05A36] hover:border-[#B05A36]",
        isSecondary &&
          "border border-[#242522]/[0.12] bg-[#FAF8F3] text-[#242522] hover:border-[#242522]/25 hover:bg-[#EAE5D9]",
        !isPrimary &&
          !isSecondary &&
          "border border-transparent bg-transparent text-[#242522] hover:text-[#C66B45]",
        className,
      )}
      {...props}
    >
      {href ? isLocal ? <Link to={href}>{content}</Link> : <a href={href}>{content}</a> : content}
    </Button>
  );
}
