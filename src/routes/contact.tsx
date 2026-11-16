import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Eyebrow } from "@/components/section";
import { Container, SiteFooter, SiteHeader } from "@/components/site-shell";
import { COMPANY_INFO } from "@/lib/velnix-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Start a Project | The Velnix" },
      {
        name: "description",
        content:
          "Tell The Velnix about your product, AI system or engineering project. Get a useful response within two business days.",
      },
    ],
  }),
  component: ContactPage,
});

type Draft = {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  brief: string;
};

const serviceOptions = [
  "MVP / new product",
  "AI system or automation",
  "Scale an existing product",
  "Fractional product / CTO",
  "Not sure yet",
];

const budgetOptions = [
  "Still defining it",
  "Under ₹1 Lakh",
  "₹1 Lakh - ₹5 Lakhs",
  "₹5 Lakhs - ₹15 Lakhs",
  "₹15 Lakhs+",
];

const timelineOptions = [
  "As soon as possible",
  "Within 1-2 months",
  "Within 3-6 months",
  "Just exploring",
];

const stepMeta = [
  { title: "Your details", description: "Who should we reply to?" },
  { title: "Project shape", description: "What kind of work, budget and timing?" },
  { title: "The brief", description: "Tell us what you're building." },
] as const;

function ContactPage() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [draft, setDraft] = useState<Draft>({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    timeline: "",
    brief: "",
  });

  function update<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
    if (errors[key]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[key];
        return next;
      });
    }
  }

  function next() {
    const newErrors: Record<string, string> = {};
    if (step === 0) {
      if (!draft.name.trim()) {
        newErrors.name = "Please add your name.";
      } else if (draft.name.trim().length < 2) {
        newErrors.name = "Name must be at least 2 characters.";
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!draft.email.trim()) {
        newErrors.email = "Please add your work email.";
      } else if (!emailRegex.test(draft.email.trim())) {
        newErrors.email = "Please enter a valid email address.";
      }

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
    }

    if (step === 1) {
      if (!draft.service) newErrors.service = "Please choose a service option.";
      if (!draft.budget) newErrors.budget = "Please choose a budget range.";
      if (!draft.timeline) newErrors.timeline = "Please choose a timeline.";

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
    }

    setErrors({});
    setStep((current) => Math.min(current + 1, stepMeta.length - 1));
  }

  function back() {
    setErrors({});
    setStep((current) => Math.max(current - 1, 0));
  }

  function buildBriefText() {
    return [
      `Name: ${draft.name || "Not provided"}`,
      `Email: ${draft.email || "Not provided"}`,
      `Company: ${draft.company || "Not provided"}`,
      `Project type: ${draft.service || "Not provided"}`,
      `Investment: ${draft.budget || "Not provided"}`,
      `Ideal start: ${draft.timeline || "Not provided"}`,
      "",
      "Project brief:",
      draft.brief,
    ].join("\n");
  }

  function submit() {
    if (!draft.brief.trim()) {
      setErrors({ brief: "Please tell us a little about the project before sending." });
      return;
    }

    const subject = encodeURIComponent(`Project enquiry from ${draft.name || "a new contact"}`);
    const body = encodeURIComponent(buildBriefText());

    setStatus("sent");
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  }

  async function copyBrief() {
    if (!draft.brief.trim()) {
      setErrors({ brief: "Please add a short project brief before copying." });
      return;
    }
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard might be unavailable in restricted contexts
    }
  }

  return (
    <main className="min-h-screen bg-[#080B12] text-[#F5F7FA]">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.08] pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-55 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        <div className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-[#1A0285]/45 blur-[130px]" />

        <Container className="relative z-10">
          <div className="max-w-3xl">
            <Eyebrow index="Contact">Start a Project</Eyebrow>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mt-5 font-display text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#F5F7FA]"
            >
              Tell us what you{" "}
              <span className="font-accent italic font-normal text-[#46D1BF]">want to ship.</span>
            </motion.h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#A6B0BD] sm:text-lg">
              Early idea or tangled production system, both are welcome. Share the context you have
              and we&apos;ll reply with useful next steps within two business days.
            </p>
          </div>
        </Container>
      </section>

      {/* Split Contact Studio & Brief Builder */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
            {/* Left Direct Details */}
            <aside className="space-y-8 rounded-3xl border border-white/[0.08] bg-[#101722]/60 p-7 sm:p-9">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#46D1BF]">
                  Direct Email
                </p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="mt-2 inline-flex items-center gap-2 font-display text-2xl font-semibold text-[#F5F7FA] transition-colors hover:text-[#00FFC6]"
                >
                  {COMPANY_INFO.email}
                  <ArrowUpRight className="h-5 w-5 text-[#46D1BF]" />
                </a>
              </div>

              <div className="border-t border-white/[0.08] pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#46D1BF]">
                  Studio Address
                </p>
                <address className="mt-3 not-italic text-sm leading-7 text-[#A6B0BD]">
                  {COMPANY_INFO.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div className="border-t border-white/[0.08] pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#46D1BF]">
                  Office Hours
                </p>
                <p className="mt-2 text-sm font-medium text-[#F5F7FA]">
                  {COMPANY_INFO.officeHours}
                </p>
              </div>

              <div className="border-t border-white/[0.08] pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#46D1BF]">
                  What Happens Next
                </p>
                <ul className="mt-3 space-y-2.5 text-xs leading-6 text-[#A6B0BD]">
                  <li className="flex items-start gap-2">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#00FFC6]" />
                    <span>A founder reviews your brief directly—no sales gatekeepers.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#00FFC6]" />
                    <span>Mutual NDA available before sharing sensitive details.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#00FFC6]" />
                    <span>Response with practical next steps within two business days.</span>
                  </li>
                </ul>
              </div>

              <div className="border-t border-white/[0.08] pt-6">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A6B0BD]/70">
                  Social Channels
                </p>
                <div className="flex flex-wrap gap-2">
                  {COMPANY_INFO.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/10 bg-[#080B12] px-3.5 py-1.5 text-xs text-[#A6B0BD] transition-colors hover:border-[#46D1BF] hover:text-[#00FFC6]"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </aside>

            {/* Right Multi-step Project Brief Builder */}
            <div className="rounded-3xl border border-white/[0.08] bg-[#0C111B]/95 p-7 shadow-[0_24px_64px_rgba(0,0,0,0.4)] sm:p-10">
              {/* Step Indicator */}
              <div className="mb-10 flex items-start justify-between">
                {stepMeta.map((s, i) => {
                  const isActive = i === step;
                  const isDone = i < step;
                  return (
                    <div key={s.title} className="flex flex-1 items-start">
                      <button
                        type="button"
                        onClick={() => {
                          setErrors({});
                          setStep(i);
                        }}
                        className="group flex flex-col items-center gap-2 cursor-pointer"
                      >
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-full border font-mono text-xs font-semibold transition-all duration-300 ${
                            isActive
                              ? "scale-105 border-[#00FFC6] bg-[#00FFC6] text-[#080B12]"
                              : isDone
                                ? "border-[#46D1BF] bg-[#46D1BF]/20 text-[#00FFC6]"
                                : "border-white/15 bg-[#101722] text-[#A6B0BD] group-hover:border-white/30"
                          }`}
                        >
                          {isDone ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <span>{String(i + 1).padStart(2, "0")}</span>
                          )}
                        </span>
                        <span
                          className={`text-xs font-medium transition-colors ${
                            isActive ? "text-[#F5F7FA]" : "text-[#A6B0BD]"
                          }`}
                        >
                          {s.title}
                        </span>
                      </button>

                      {i < stepMeta.length - 1 && (
                        <div className="relative mx-2 mt-[18px] h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            className="absolute inset-y-0 left-0 bg-[#00FFC6]"
                            initial={false}
                            animate={{ width: isDone ? "100%" : "0%" }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mb-8">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F5F7FA] md:text-3xl">
                  {stepMeta[step].title}
                </h2>
                <p className="mt-1.5 text-sm text-[#A6B0BD]">{stepMeta[step].description}</p>
              </div>

              <AnimatePresence mode="wait">
                {step === 0 ? (
                  <motion.div
                    key="step-1"
                    initial={reduce ? false : { opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? undefined : { opacity: 0, x: -14 }}
                    transition={{ duration: 0.3 }}
                    className="grid gap-6"
                  >
                    <div className="grid gap-6 md:grid-cols-2">
                      <Field label="Your name *" error={errors.name}>
                        <TextInput
                          value={draft.name}
                          onChange={(value) => update("name", value)}
                          placeholder="Mihir Rabari"
                          autoComplete="name"
                          hasError={!!errors.name}
                        />
                      </Field>
                      <Field label="Work email *" error={errors.email}>
                        <TextInput
                          value={draft.email}
                          onChange={(value) => update("email", value)}
                          placeholder="you@company.com"
                          autoComplete="email"
                          type="email"
                          hasError={!!errors.email}
                        />
                      </Field>
                    </div>
                    <Field label="Company" error={errors.company}>
                      <TextInput
                        value={draft.company}
                        onChange={(value) => update("company", value)}
                        placeholder="Company or product name"
                        autoComplete="organization"
                        hasError={!!errors.company}
                      />
                    </Field>
                  </motion.div>
                ) : step === 1 ? (
                  <motion.div
                    key="step-2"
                    initial={reduce ? false : { opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? undefined : { opacity: 0, x: -14 }}
                    transition={{ duration: 0.3 }}
                    className="grid gap-8"
                  >
                    <div>
                      <span className="mb-3 flex items-center justify-between text-xs font-medium text-[#F5F7FA]">
                        <span>What do you need? *</span>
                        {errors.service && (
                          <span className="text-xs font-medium text-rose-400">
                            {errors.service}
                          </span>
                        )}
                      </span>
                      <OptionSelector
                        value={draft.service}
                        options={serviceOptions}
                        onChange={(value) => update("service", value)}
                        hasError={!!errors.service}
                        columns="grid-cols-1 sm:grid-cols-2"
                      />
                    </div>

                    <div>
                      <span className="mb-3 flex items-center justify-between text-xs font-medium text-[#F5F7FA]">
                        <span>Indicative investment *</span>
                        {errors.budget && (
                          <span className="text-xs font-medium text-rose-400">{errors.budget}</span>
                        )}
                      </span>
                      <OptionSelector
                        value={draft.budget}
                        options={budgetOptions}
                        onChange={(value) => update("budget", value)}
                        hasError={!!errors.budget}
                        columns="grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
                      />
                    </div>

                    <div>
                      <span className="mb-3 flex items-center justify-between text-xs font-medium text-[#F5F7FA]">
                        <span>Ideal start *</span>
                        {errors.timeline && (
                          <span className="text-xs font-medium text-rose-400">
                            {errors.timeline}
                          </span>
                        )}
                      </span>
                      <OptionSelector
                        value={draft.timeline}
                        options={timelineOptions}
                        onChange={(value) => update("timeline", value)}
                        hasError={!!errors.timeline}
                        columns="grid-cols-1 sm:grid-cols-2"
                      />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="step-3"
                    initial={reduce ? false : { opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? undefined : { opacity: 0, x: -14 }}
                    transition={{ duration: 0.3 }}
                    className="grid gap-6"
                  >
                    {(draft.service || draft.budget || draft.timeline) && (
                      <div className="flex flex-wrap items-center gap-2">
                        {[draft.service, draft.budget, draft.timeline]
                          .filter(Boolean)
                          .map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[#46D1BF]/30 bg-[#101722] px-3 py-1 font-mono text-[10px] text-[#46D1BF]"
                            >
                              {tag}
                            </span>
                          ))}
                      </div>
                    )}

                    <Field label="Tell us about the project *" error={errors.brief}>
                      <TextArea
                        value={draft.brief}
                        onChange={(value) => update("brief", value)}
                        placeholder="What are you building, who is it for, what exists today, and what needs to happen next?"
                        hasError={!!errors.brief}
                      />
                    </Field>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Footer Actions */}
              <div className="mt-8 flex flex-col gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-sm text-[11px] leading-5 text-[#A6B0BD]">
                  Your details stay in your browser until you submit. Submitting prepares the brief
                  in your email app.
                </p>

                <div className="flex flex-wrap gap-3">
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={back}
                      className="inline-flex h-11 items-center rounded-full border border-white/15 bg-[#101722] px-5 text-sm font-semibold text-[#F5F7FA] transition-colors hover:border-[#46D1BF] cursor-pointer"
                    >
                      Back
                    </button>
                  )}

                  {step < stepMeta.length - 1 ? (
                    <button
                      type="button"
                      onClick={next}
                      className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#00FFC6] px-6 text-sm font-semibold text-[#080B12] transition-all hover:-translate-y-0.5 hover:bg-[#46D1BF] cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={copyBrief}
                        className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-[#101722] px-5 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#46D1BF] cursor-pointer"
                      >
                        <Copy className="h-3.5 w-3.5 text-[#46D1BF]" />
                        <span>{copied ? "Copied!" : "Copy brief"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={submit}
                        className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#00FFC6] px-6 text-sm font-semibold text-[#080B12] transition-all hover:-translate-y-0.5 hover:bg-[#46D1BF] cursor-pointer"
                      >
                        <span>Send brief</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              <AnimatePresence>
                {status === "sent" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    className="mt-4 flex items-center gap-2 rounded-xl border border-[#00FFC6]/30 bg-[#00FFC6]/10 px-4 py-3 text-sm text-[#00FFC6]"
                  >
                    <Check className="h-4 w-4 shrink-0" />
                    <span>
                      Your email app should now be open with the full brief ready to send to{" "}
                      {COMPANY_INFO.email}.
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Container>
      </section>

      <SiteFooter />
    </main>
  );
}

/* ── Form Helper Components ── */

function Field({ label, children, error }: { label: string; children: ReactNode; error?: string }) {
  return (
    <label className="block">
      <span className="text-xs font-medium tracking-[0.02em] text-[#F5F7FA]">{label}</span>
      <div className="mt-2">{children}</div>
      {error && <p className="mt-1.5 text-xs font-medium text-rose-400">{error}</p>}
    </label>
  );
}

function TextInput({
  value,
  onChange,
  placeholder,
  autoComplete,
  hasError = false,
  type = "text",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
  hasError?: boolean;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      autoComplete={autoComplete}
      className={`h-12 w-full rounded-xl border bg-[#080B12] px-4 text-sm text-[#F5F7FA] outline-none transition-colors placeholder:text-[#A6B0BD]/45 ${
        hasError
          ? "border-rose-500 focus:border-rose-400"
          : "border-white/10 hover:border-white/25 focus:border-[#00FFC6]"
      }`}
    />
  );
}

function TextArea({
  value,
  onChange,
  placeholder,
  hasError = false,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hasError?: boolean;
}) {
  return (
    <textarea
      value={value}
      onChange={(event) => onChange(event.target.value)}
      rows={6}
      placeholder={placeholder}
      className={`min-h-[190px] w-full resize-y rounded-xl border bg-[#080B12] px-4 py-3 text-sm leading-7 text-[#F5F7FA] outline-none transition-colors placeholder:text-[#A6B0BD]/45 ${
        hasError
          ? "border-rose-500 focus:border-rose-400"
          : "border-white/10 hover:border-white/25 focus:border-[#00FFC6]"
      }`}
    />
  );
}

function OptionSelector({
  value,
  options,
  onChange,
  hasError = false,
  columns = "grid-cols-1 sm:grid-cols-2",
}: {
  value: string;
  options: string[];
  onChange: (val: string) => void;
  hasError?: boolean;
  columns?: string;
}) {
  return (
    <div className={`grid gap-3 ${columns}`}>
      {options.map((option) => {
        const isSelected = value === option;
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all duration-200 cursor-pointer ${
              isSelected
                ? "border-[#00FFC6] bg-[#00FFC6]/10 text-[#F5F7FA]"
                : hasError
                  ? "border-rose-500/60 bg-[#080B12] text-[#A6B0BD] hover:border-rose-400"
                  : "border-white/10 bg-[#080B12] text-[#A6B0BD] hover:border-white/25 hover:text-[#F5F7FA]"
            }`}
          >
            <span className="text-xs font-medium leading-snug sm:text-sm">{option}</span>
            <span
              className={`ml-2 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                isSelected
                  ? "border-[#00FFC6] bg-[#00FFC6] text-[#080B12]"
                  : hasError
                    ? "border-rose-400"
                    : "border-white/20"
              }`}
            >
              {isSelected && <Check className="h-3 w-3" />}
            </span>
          </button>
        );
      })}
    </div>
  );
}
