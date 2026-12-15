import { FooterCurtain } from "@/components/global/FooterCurtain";
import { BRAND_FACTS, SERVICE_DIVISIONS } from "@/lib/siteConfig";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

const COMPANY_LINKS = [
  { label: "About VVA", href: "/about" },
  { label: "Our Projects", href: "/projects" },
  { label: "Our Process", href: "/process" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Insights", href: "/insights" },
  { label: "Book a Private Consultation", href: "/contact" },
] as const;

export function Footer() {
  return (
    <footer
      data-surface="forest"
      className="bg-forest border-gold/45 relative border-t text-white"
    >
      <FooterCurtain>
        <div className="vva-container relative py-16 md:py-24">
          <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 border-l border-white/10 lg:block" />

          <div className="vva-grid">
            <div className="col-span-4 space-y-6 lg:col-span-4">
              <p className="text-beige font-sans text-xs tracking-[0.18em] uppercase">
                {BRAND_FACTS.name}
              </p>
              <p className="font-serif text-2xl leading-[1.3] text-white">
                {BRAND_FACTS.brandLine}
              </p>
              <p className="text-sm text-white/75">{BRAND_FACTS.tagline}</p>
            </div>

            <div className="col-span-4 grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8">
              <div className="space-y-4">
                <h2 className="text-beige font-sans text-xs tracking-[0.18em] uppercase">
                  Divisions
                </h2>
                <ul className="space-y-2.5 text-sm text-white/85">
                  {SERVICE_DIVISIONS.map((div) => (
                    <li key={div.id}>
                      <TransitionLink
                        href={div.href}
                        data-cursor="link"
                        className="hover:text-gold transition-colors"
                      >
                        {div.label}
                      </TransitionLink>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="text-beige font-sans text-xs tracking-[0.18em] uppercase">
                  Practice
                </h2>
                <ul className="space-y-2.5 text-sm text-white/85">
                  {COMPANY_LINKS.map((item) => (
                    <li key={item.href}>
                      <TransitionLink
                        href={item.href}
                        data-cursor="link"
                        className="hover:text-gold transition-colors"
                      >
                        {item.label}
                      </TransitionLink>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="text-beige font-sans text-xs tracking-[0.18em] uppercase">
                  Studio Desk
                </h2>
                <ul className="space-y-2.5 text-sm text-white/85">
                  <li>Pan-India Commissions</li>
                  <li>Private Consultations by Appointment</li>
                  <li className="pt-1">
                    <TransitionLink
                      href="/contact"
                      data-cursor="link"
                      className="text-beige underline underline-offset-4 transition-colors hover:text-white"
                    >
                      Schedule Studio Desk Call
                    </TransitionLink>
                  </li>
                  <li className="pt-2 text-xs text-white/65">
                    Regional city offices connect through our central consultation desk.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-16 overflow-hidden border-t border-white/15 pt-10">
            <div
              aria-hidden="true"
              className="flex items-baseline justify-between font-serif text-[clamp(4.5rem,18vw,16rem)] leading-[0.85] tracking-[-0.04em] text-white/95 select-none"
            >
              {"VVA".split("").map((char, idx) => (
                <span
                  key={`${char}-${idx}`}
                  data-footer-letter=""
                  className="inline-block"
                >
                  {char}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/75">
            <p>&copy; 2026 {BRAND_FACTS.name}. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <TransitionLink href="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </TransitionLink>
              <TransitionLink href="/terms" className="hover:text-white">
                Terms
              </TransitionLink>
            </div>
          </div>
        </div>
      </FooterCurtain>
    </footer>
  );
}
