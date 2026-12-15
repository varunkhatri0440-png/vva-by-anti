import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { ContactTabs } from "@/components/forms/ContactTabs";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { DraftNotice } from "@/components/primitives/DraftNotice";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { PageShell } from "@/components/primitives/PageShell";
import { Section } from "@/components/primitives/Section";
import { getSiteSettings } from "@/lib/cms/repository";
import { BRAND_FACTS, DEFAULT_CONTACT_DETAILS } from "@/lib/siteConfig";
import { SplitHeading } from "@/motion/components/SplitHeading";

export const metadata: Metadata = buildPageMetadata({
  title: "Book a Private Consultation",
  description:
    "Your next space deserves thoughtful planning and exceptional execution. Start a conversation with VVA Interiors & Architects.",
  path: "/contact",
});

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const phoneDisplay = settings?.phone?.trim() || DEFAULT_CONTACT_DETAILS.phoneDisplay;
  const emailDisplay = settings?.email?.trim() || DEFAULT_CONTACT_DETAILS.emailDisplay;
  const officeAddress =
    settings?.officeAddress?.trim() || DEFAULT_CONTACT_DETAILS.officeAddress;
  const hasVerifiedContact = Boolean(
    settings?.phone || settings?.email || settings?.officeAddress,
  );
  const turnstileSiteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ||
    process.env.TURNSTILE_SITE_KEY?.trim() ||
    undefined;

  return (
    <PageShell page="contact" className="pt-20">
      <Section surface="white" id="contact-hero">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Book a Private Consultation", href: "/contact" },
          ]}
        />

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div>
              <Eyebrow withRule>Private Consultation</Eyebrow>
              <SplitHeading
                as="h1"
                id="hero-heading"
                tabIndex={-1}
                trigger="ready"
                className="text-h1 mt-5 font-serif leading-[1.04] font-light outline-none"
              >
                Let&apos;s Create Something{" "}
                <em className="font-light italic">Exceptional.</em>
              </SplitHeading>
              <p className="text-forest/85 text-body mt-6 leading-relaxed">
                Your next space deserves thoughtful planning and exceptional execution.
                Let&apos;s start a conversation.
              </p>
            </div>

            <div className="border-forest/20 space-y-6 border-t pt-6">
              <div>
                <p className="text-forest/80 text-[length:var(--text-label)] tracking-[0.16em] uppercase">
                  Studio Desk
                </p>
                <p className="mt-2 font-serif text-xl font-light">{BRAND_FACTS.name}</p>
              </div>

              <div>
                <p className="text-forest/80 text-[length:var(--text-label)] tracking-[0.16em] uppercase">
                  Telephone
                </p>
                {settings?.phone ? (
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="mt-1 inline-block text-sm font-medium underline underline-offset-4"
                  >
                    {phoneDisplay}
                  </a>
                ) : (
                  <p className="text-forest/80 mt-1 text-sm">{phoneDisplay}</p>
                )}
              </div>

              <div>
                <p className="text-forest/80 text-[length:var(--text-label)] tracking-[0.16em] uppercase">
                  Direct Email
                </p>
                {settings?.email ? (
                  <a
                    href={`mailto:${settings.email}`}
                    className="mt-1 inline-block text-sm font-medium underline underline-offset-4"
                  >
                    {emailDisplay}
                  </a>
                ) : (
                  <p className="text-forest/80 mt-1 text-sm">{emailDisplay}</p>
                )}
              </div>

              <div>
                <p className="text-forest/80 text-[length:var(--text-label)] tracking-[0.16em] uppercase">
                  Studio Address
                </p>
                <p className="text-forest/80 mt-1 text-sm leading-relaxed">
                  {officeAddress}
                </p>
              </div>

              {!hasVerifiedContact ? (
                <DraftNotice area="Studio contact details">
                  Live telephone, email, WhatsApp, and studio street address will replace
                  these placeholders once entered in Sanity Site Settings.
                </DraftNotice>
              ) : null}
            </div>
          </div>

          <div className="border-forest/15 bg-beige/30 border p-6 md:p-10 lg:col-span-7">
            <ContactTabs turnstileSiteKey={turnstileSiteKey} />
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
