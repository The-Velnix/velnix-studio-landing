import { createFileRoute } from "@tanstack/react-router";
import { Eyebrow } from "@/components/section";
import { Container, SiteFooter, SiteHeader } from "@/components/site-shell";
import { COMPANY_INFO } from "@/lib/velnix-data";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Website terms | Velnix" }] }),
  component: TermsPage,
});

const termsSections = [
  {
    title: "Using this website",
    body: "You may use this website for lawful informational purposes. Do not attempt to disrupt, probe or misuse the website or its supporting systems.",
  },
  {
    title: "Content",
    body: "Website content is provided for general information and may change. It is not a binding proposal, warranty or professional advice. Project scope, pricing, ownership and service commitments are governed only by a separately signed agreement.",
  },
  {
    title: "Intellectual property",
    body: "Unless stated otherwise, The Velnix owns the website design, copy and original materials. Product and client marks belong to their respective owners.",
  },
  {
    title: "Liability",
    body: "To the extent permitted by law, The Velnix is not liable for loss arising solely from reliance on this website or from temporary website unavailability.",
  },
];

function TermsPage() {
  return (
    <main className="min-h-screen bg-[#F3F0E8] text-[#242522]">
      <SiteHeader />

      <Container className="max-w-[840px] pb-24 pt-36 md:pt-40">
        <Eyebrow>Legal &middot; Updated June 21, 2026</Eyebrow>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] text-[#242522] md:text-5xl">
          Website terms
        </h1>

        <div className="mt-10 space-y-10 border-t border-[#242522]/[0.08] pt-10">
          {termsSections.map((sec, idx) => (
            <section key={sec.title}>
              <p className="font-mono text-[12px] font-medium tabular-nums text-[#C66B45]">
                0{idx + 1}
              </p>
              <h2 className="mt-2 font-display text-2xl font-medium text-[#242522]">{sec.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[#52544E] md:text-base">{sec.body}</p>
            </section>
          ))}

          <section>
            <p className="font-mono text-[12px] font-medium tabular-nums text-[#C66B45]">05</p>
            <h2 className="mt-2 font-display text-2xl font-medium text-[#242522]">Contact</h2>
            <p className="mt-3 text-sm leading-7 text-[#52544E] md:text-base">
              Questions may be sent to{" "}
              <a
                className="text-[#172B25] underline underline-offset-4 hover:text-[#C66B45]"
                href={`mailto:${COMPANY_INFO.email}`}
              >
                {COMPANY_INFO.email}
              </a>
              .
            </p>
          </section>
        </div>
      </Container>

      <SiteFooter />
    </main>
  );
}
