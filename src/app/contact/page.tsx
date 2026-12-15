import { buildPageMetadata } from "@/lib/seo";
import { ContactTabs } from "@/components/forms/ContactTabs";
import { Breadcrumbs } from "@/components/global/Breadcrumbs";
import { PageShell } from "@/components/primitives/PageShell";
import { getSiteSettings } from "@/lib/cms/repository";
import { BRAND_FACTS, SERVICE_DIVISIONS } from "@/lib/siteConfig";
import { HOME_COPY } from "@/lib/data/home";

export const metadata = buildPageMetadata({
  title: BRAND_FACTS.primaryCta,
  description: HOME_COPY.finalCta.body,
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ division?: string | string[] }>;
}) {
  const [settings, params] = await Promise.all([getSiteSettings(), searchParams]);
  const division = SERVICE_DIVISIONS.find((d) => d.id === params.division);
  const turnstileSiteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ||
    process.env.TURNSTILE_SITE_KEY?.trim() ||
    undefined;
  return (
    <PageShell page="contact" className="pt-20">
      <section id="contact-hero" className="consultation">
        <div className="consult-copy" data-surface="forest">
          <Breadcrumbs
            surface="forest"
            items={[
              { label: "Home", href: "/" },
              { label: "Contact", href: "/contact" },
            ]}
          />
          <p className="kicker">{division?.label ?? BRAND_FACTS.name}</p>
          <h1 tabIndex={-1}>
            Book a Private <em>Consultation</em>
          </h1>
          <p>{HOME_COPY.finalCta.body}</p>
          <ul className="border-gold/30 mt-8 grid max-w-md grid-cols-1 gap-3 border-t pt-6 text-xs tracking-[0.12em] text-white/80 uppercase">
            {SERVICE_DIVISIONS.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-4">
                <span>
                  <span className="text-beige mr-2">{item.number}</span>
                  {item.label}
                </span>
                <span className="bg-gold/50 h-px flex-1" aria-hidden="true" />
                <span className="text-beige">Pan-India</span>
              </li>
            ))}
          </ul>
          {(settings?.phone || settings?.email || settings?.officeAddress) && (
            <address>
              {settings.phone && (
                <a href={`tel:${settings.phone.replace(/\s+/g, "")}`}>{settings.phone}</a>
              )}
              {settings.email && (
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              )}
              {settings.officeAddress && <p>{settings.officeAddress}</p>}
            </address>
          )}
        </div>
        <div className="consult-fields" data-surface="white">
          <ContactTabs
            key={division?.id}
            initialDivision={division?.id}
            turnstileSiteKey={turnstileSiteKey}
          />
        </div>
      </section>
    </PageShell>
  );
}
