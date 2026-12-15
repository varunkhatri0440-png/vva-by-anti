import { BRAND_FACTS, SERVICE_DIVISIONS } from "@/lib/siteConfig";
import type { HOME_COPY } from "@/lib/data/home";
import { TransitionLink } from "@/motion/transitions/TransitionLink";
import { LineIcon } from "@/components/primitives/LineIcon";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { Residence } from "./Residence";
import { ModelControls } from "./ModelControls";

export function HomeHero({ hero }: { hero: typeof HOME_COPY.hero }) {
  return (
    <ModelControls>
      <div className="vva-container arrival-layout">
        <div className="arrival-main">
          <div className="arrival-copy">
            <p className="kicker">
              Interiors &amp; Architects <i className="dot" /> Pan-India
            </p>
            <h1 id="hero-heading" tabIndex={-1}>
              {hero.headingLead}
              <em>{hero.headingItalic}</em>
            </h1>
            <p className="intro-text">{BRAND_FACTS.brandLine}</p>
            <div className="actions">
              <PrimaryButton
                label={BRAND_FACTS.primaryCta}
                href="/contact"
                analyticsEvent="book_consultation_click"
                ctaLocation="hero"
                pageName="home"
              />
              <TransitionLink className="quiet-link" href="/process">
                Our Process <LineIcon name="arrow-up-right" />
              </TransitionLink>
            </div>
          </div>

          <div className="study-model">
            <Residence />
          </div>
        </div>

        <nav className="arrival-index" aria-label="Explore services">
          <a href="#services" className="down-link" data-transition-ignore="true">
            <span aria-hidden="true">&#8595;</span> Scroll to explore
          </a>
          {SERVICE_DIVISIONS.map((item) => (
            <TransitionLink key={item.id} href={item.href} className="division-link">
              <span aria-hidden="true">{item.number}</span>
              {item.label}
              <LineIcon name="arrow-up-right" />
            </TransitionLink>
          ))}
        </nav>
      </div>

      {/* Architectural elevation HUD revealed only while the hero camera locks on desktop */}
      <div className="hero-stage-hud" aria-hidden="true">
        <ul className="hero-stage-levels">
          <li data-stage-caption="base">
            <span>00</span> Living Salon, Kitchen &amp; Stair
          </li>
          <li data-stage-caption="storey">
            <span>01</span> Private Suites &amp; Double Void
          </li>
          <li data-stage-caption="roof">
            <span>02</span> Terrace &amp; Skylight Canopy
          </li>
        </ul>
        <div className="hero-stage-track">
          <div className="hero-stage-progress" />
        </div>
      </div>
    </ModelControls>
  );
}
