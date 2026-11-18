import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Eyebrow } from "@/components/section";
import { Container, SiteFooter, SiteHeader } from "@/components/site-shell";
import { COMPANY_INFO } from "@/lib/velnix-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Start a project | Velnix" },
      {
        name: "description",
        content:
          "Have something ambitious in mind? Let's turn your next big idea into something real. Response within two business days.",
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
  { title: "The brief", description: "Tell us what you're building" },
] as const;

function ContactPage() {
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
    <main className="min-h-screen bg-[#F3F0E8] text-[#242522]">
      <SiteHeader />

      {/* Hero */}
      <section className="border-b border-[#242522]/[0.08] bg-[#F3F0E8] pt-32 pb-16 md:pt-36 md:pb-20">
        <Container>
          <div className="max-w-3xl">
            <Eyebrow index="Contact">Start a project</Eyebrow>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#242522]">
              Have something ambitious in mind?
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#52544E] sm:text-lg">
              Let&apos;s turn your next big idea into something real. Early product concepts and
              existing production architectures are both welcome—our founders reply directly within
              two business days.
            </p>
          </div>
        </Container>
      </section>

      {/* Split Studio Coordinates & Brief Builder */}
      <section className="bg-[#EAE5D9] py-16 md:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
            {/* Left Direct Details Sidebar */}
            <aside className="space-y-7 rounded-[14px] border border-[#242522]/[0.1] bg-[#172B25] p-6 text-[#F3F0E8] sm:p-8">
              <div>
                <p className="font-mono text-[12px] text-[#C66B45]">Direct email</p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="mt-2 inline-flex items-center gap-2 font-display text-2xl font-medium text-[#F3F0E8] transition-colors duration-150 hover:text-[#C66B45]"
                >
                  {COMPANY_INFO.email}
                  <ArrowUpRight strokeWidth={1.5} className="h-5 w-5 text-[#C66B45]" />
                </a>
              </div>

              <div className="border-t border-[#F3F0E8]/[0.08] pt-6">
                <p className="font-mono text-[12px] text-[#C66B45]">Studio address</p>
                <address className="mt-2.5 not-italic text-sm leading-7 text-[#B4B8A3]">
                  {COMPANY_INFO.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>

              <div className="border-t border-[#F3F0E8]/[0.08] pt-6">
                <p className="font-mono text-[12px] text-[#C66B45]">Office hours</p>
                <p className="mt-2 text-sm font-medium tabular-nums text-[#F3F0E8]">
                  {COMPANY_INFO.officeHours}
                </p>
              </div>

              <div className="border-t border-[#F3F0E8]/[0.08] pt-6">
                <p className="font-mono text-[12px] text-[#C66B45]">What happens next</p>
                <ul className="mt-3 space-y-2.5 text-xs leading-6 text-[#B4B8A3]">
                  <li className="flex items-start gap-2">
                    <Check strokeWidth={1.5} className="mt-1 h-3.5 w-3.5 shrink-0 text-[#C66B45]" />
                    <span>A founder reviews your brief directly—no sales layers.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check strokeWidth={1.5} className="mt-1 h-3.5 w-3.5 shrink-0 text-[#C66B45]" />
                    <span>Mutual NDA available before sharing sensitive details.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check strokeWidth={1.5} className="mt-1 h-3.5 w-3.5 shrink-0 text-[#C66B45]" />
                    <span>Structured reply within two business days.</span>
                  </li>
                </ul>
              </div>

              <div className="border-t border-[#F3F0E8]/[0.08] pt-6">
                <p className="mb-3 font-mono text-[12px] text-[#B4B8A3]">Social channels</p>
                <div className="flex flex-wrap gap-2">
                  {COMPANY_INFO.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-[6px] border border-[#F3F0E8]/[0.14] bg-[#11211C] px-3 py-1.5 text-xs text-[#F3F0E8] transition-colors duration-150 hover:border-[#C66B45] hover:text-[#C66B45]"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </aside>

            {/* Right Multi-step Project Brief Builder */}
            <div className="rounded-[14px] border border-[#242522]/[0.08] bg-[#FAF8F3] p-6 sm:p-10">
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
                        className="group flex cursor-pointer flex-col items-center gap-2"
                      >
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-[8px] border font-mono text-xs font-medium tabular-nums transition-colors duration-150 ${
                            isActive
                              ? "border-[#C66B45] bg-[#C66B45] text-[#FAF8F3]"
                              : isDone
                                ? "border-[#172B25] bg-[#172B25] text-[#F3F0E8]"
                                : "border-[#242522]/[0.14] bg-[#F3F0E8] text-[#52544E] group-hover:border-[#242522]"
                          }`}
                        >
                          {isDone ? (
                            <Check strokeWidth={1.5} className="h-4 w-4" />
                          ) : (
                            <span>{String(i + 1).padStart(2, "0")}</span>
                          )}
                        </span>
                        <span
                          className={`text-xs font-medium transition-colors duration-150 ${
                            isActive ? "text-[#242522]" : "text-[#52544E]"
                          }`}
                        >
                          {s.title}
                        </span>
                      </button>

                      {i < stepMeta.length - 1 && (
                        <div className="mx-2 mt-[18px] h-[2px] flex-1 overflow-hidden bg-[#242522]/[0.1]">
                          <div
                            className="h-full bg-[#C66B45] transition-transform duration-150 origin-left"
                            style={{ transform: `scaleX(${isDone ? 1 : 0})` }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mb-8 border-b border-[#242522]/[0.08] pb-5">
                <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#242522] md:text-3xl">
                  {stepMeta[step].title}
                </h2>
                <p className="mt-1.5 text-sm text-[#52544E]">{stepMeta[step].description}</p>
              </div>

              {step === 0 ? (
                <div className="grid gap-6">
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
                </div>
              ) : step === 1 ? (
                <div className="grid gap-8">
                  <div>
                    <span className="mb-3 flex items-center justify-between text-xs font-medium text-[#242522]">
                      <span>What do you need? *</span>
                      {errors.service && (
                        <span className="text-xs font-medium text-[#DC2626]">{errors.service}</span>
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
                    <span className="mb-3 flex items-center justify-between text-xs font-medium text-[#242522]">
                      <span>Indicative investment *</span>
                      {errors.budget && (
                        <span className="text-xs font-medium text-[#DC2626]">{errors.budget}</span>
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
                    <span className="mb-3 flex items-center justify-between text-xs font-medium text-[#242522]">
                      <span>Ideal start *</span>
                      {errors.timeline && (
                        <span className="text-xs font-medium text-[#DC2626]">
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
                </div>
              ) : (
                <div className="grid gap-6">
                  {(draft.service || draft.budget || draft.timeline) && (
                    <div className="flex flex-wrap items-center gap-2">
                      {[draft.service, draft.budget, draft.timeline].filter(Boolean).map((tag) => (
                        <span key={tag} className="velnix-keycap">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <Field label="Tell us about the project *" error={errors.brief}>
                    <TextArea
                      value={draft.brief}
                      onChange={(value) => update("brief", value)}
                      placeholder="What you are building, who uses it, what exists today"
                      hasError={!!errors.brief}
                    />
                  </Field>
                </div>
              )}

              {/* Footer Actions */}
              <div className="mt-8 flex flex-col gap-4 border-t border-[#242522]/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-sm text-xs leading-5 text-[#74766E]">
                  Your details stay in your browser until you submit. Submitting opens the complete
                  brief in your email client.
                </p>

                <div className="flex flex-wrap gap-3">
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={back}
                      className="inline-flex h-11 cursor-pointer items-center rounded-[8px] border border-[#242522]/[0.14] bg-[#F3F0E8] px-5 text-sm font-medium text-[#242522] transition-colors duration-150 hover:bg-[#EAE5D9]"
                    >
                      Back
                    </button>
                  )}

                  {step < stepMeta.length - 1 ? (
                    <button
                      type="button"
                      onClick={next}
                      className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-[8px] bg-[#172B25] px-5 text-sm font-medium text-[#F3F0E8] transition-colors duration-150 hover:bg-[#C66B45]"
                    >
                      <span>Continue</span>
                      <ArrowRight strokeWidth={1.5} className="h-4 w-4" />
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={copyBrief}
                        className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-[8px] border border-[#242522]/[0.14] bg-[#F3F0E8] px-5 text-xs font-medium text-[#242522] transition-colors duration-150 hover:border-[#C66B45]"
                      >
                        <Copy strokeWidth={1.5} className="h-3.5 w-3.5 text-[#C66B45]" />
                        <span>{copied ? "Copied" : "Copy brief"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={submit}
                        className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-[8px] bg-[#C66B45] px-5 text-sm font-medium text-[#FAF8F3] transition-colors duration-150 hover:bg-[#B05A36]"
                      >
                        <span>Send brief</span>
                        <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {status === "sent" && (
                <div
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-[8px] border border-[#172B25]/30 bg-[#172B25] px-4 py-3 text-sm text-[#F3F0E8]"
                >
                  <Check strokeWidth={1.5} className="h-4 w-4 shrink-0 text-[#4CC38A]" />
                  <span>
                    Your email app should now be open with the full brief ready to send to{" "}
                    {COMPANY_INFO.email}.
                  </span>
                </div>
              )}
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
      <span className="text-xs font-medium text-[#242522]">{label}</span>
      <div className="mt-2">{children}</div>
      {error && <p className="mt-1.5 text-xs font-medium text-[#DC2626]">{error}</p>}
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
      className={`h-11 w-full rounded-[8px] border bg-[#F3F0E8] px-4 text-sm text-[#242522] outline-none transition-colors duration-150 placeholder:text-[#74766E] ${
        hasError
          ? "border-[#DC2626] focus:border-[#DC2626]"
          : "border-[#242522]/[0.14] hover:border-[#242522]/30 focus:border-[#C66B45]"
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
      className={`min-h-[180px] w-full resize-y rounded-[8px] border bg-[#F3F0E8] px-4 py-3 text-sm leading-7 text-[#242522] outline-none transition-colors duration-150 placeholder:text-[#74766E] ${
        hasError
          ? "border-[#DC2626] focus:border-[#DC2626]"
          : "border-[#242522]/[0.14] hover:border-[#242522]/30 focus:border-[#C66B45]"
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
            className={`flex cursor-pointer items-center justify-between rounded-[8px] border px-4 py-3 text-left transition-colors duration-150 ${
              isSelected
                ? "border-[#172B25] bg-[#172B25] text-[#F3F0E8]"
                : hasError
                  ? "border-[#DC2626] bg-[#F3F0E8] text-[#52544E]"
                  : "border-[#242522]/[0.12] bg-[#F3F0E8] text-[#52544E] hover:border-[#C66B45] hover:text-[#242522]"
            }`}
          >
            <span className="text-xs font-medium leading-snug sm:text-sm">{option}</span>
            <span
              className={`ml-2 flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border ${
                isSelected
                  ? "border-[#C66B45] bg-[#C66B45] text-[#FAF8F3]"
                  : hasError
                    ? "border-[#DC2626]"
                    : "border-[#242522]/25"
              }`}
            >
              {isSelected && <Check strokeWidth={1.5} className="h-3 w-3" />}
            </span>
          </button>
        );
      })}
    </div>
  );
}
