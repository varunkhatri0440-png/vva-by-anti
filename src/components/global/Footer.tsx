import { BRAND_FACTS, SERVICE_DIVISIONS } from "@/lib/siteConfig";
import { TransitionLink } from "@/motion/transitions/TransitionLink";
import { LineIcon } from "@/components/primitives/LineIcon";

export function Footer() {
  return (
    <footer className="site-footer" data-surface="forest">
      <div className="vva-container">
        <div className="footer-nav">
          <div>
            <TransitionLink href="/" aria-label="Home" className="wordmark">
              <span>VVA</span>
              <small>
                Interiors &amp;
                <br /> Architects
              </small>
            </TransitionLink>
            <p>{BRAND_FACTS.tagline}</p>
          </div>
          <nav aria-label="Services">
            {SERVICE_DIVISIONS.map((link) => (
              <TransitionLink key={link.id} href={link.href}>
                {link.label}
              </TransitionLink>
            ))}
          </nav>
          <nav aria-label="Studio">
            <TransitionLink href="/about">About VVA</TransitionLink>
            <TransitionLink href="/projects">Our Projects</TransitionLink>
            <TransitionLink href="/process">Our Process</TransitionLink>
          </nav>
          <nav aria-label="More">
            <TransitionLink href="/sustainability">Sustainability</TransitionLink>
            <TransitionLink href="/insights">Insights</TransitionLink>
            <TransitionLink href="/contact" className="quiet-link">
              Contact <LineIcon name="arrow-up-right" />
            </TransitionLink>
          </nav>
        </div>
        <div className="footer-base">
          <span>© 2026 {BRAND_FACTS.name}</span>
          <TransitionLink href="/privacy-policy">Privacy Policy</TransitionLink>
          <TransitionLink href="/terms">Terms</TransitionLink>
          <a href="#main-content" data-transition-ignore="true">
            Back to top &uarr;
          </a>
        </div>
        <div id="consent-slot" />
      </div>
    </footer>
  );
}
