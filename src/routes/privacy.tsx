import { createFileRoute } from "@tanstack/react-router";
import { Eyebrow } from "@/components/section";
import { Container, SiteFooter, SiteHeader } from "@/components/site-shell";
import { COMPANY_INFO } from "@/lib/velnix-data";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy policy | Velnix" }] }),
  component: PrivacyPage,
});

const privacySections = [
  {
    title: "The short version",
    body: "This website does not store project briefs submitted through the contact form. The form prepares an email in your own email application. We receive information only when you choose to send that email.",
  },
  {
    title: "Information you provide",
    body: "When you contact The Velnix, we may receive your name, email address, company details and project information. We use it to respond, assess a potential engagement and provide requested services.",
  },
  {
    title: "Sharing and retention",
    body: "We do not sell personal information. We share it only with service providers required to operate our business, when legally required, or with your permission. Enquiry information is retained only as long as reasonably needed for business and legal purposes.",
  },
  {
    title: "Your choices",
    body: "You may request access, correction or deletion of personal information we hold by emailing hello@thevelnix.com. Applicable rights depend on your location.",
  },
];

function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#F3F0E8] text-[#242522]">
      <SiteHeader />

      <Container className="max-w-[840px] pb-24 pt-36 md:pt-40">
        <Eyebrow>Legal &middot; Updated June 21, 2026</Eyebrow>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-[-0.03em] text-[#242522] md:text-5xl">
          Privacy policy
        </h1>

        <div className="mt-10 space-y-10 border-t border-[#242522]/[0.08] pt-10">
          {privacySections.map((sec, idx) => (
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
              Questions about this policy can be sent to{" "}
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
