"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { LineIcon } from "@/components/primitives/LineIcon";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { BRAND_FACTS, SERVICE_DIVISIONS } from "@/lib/siteConfig";
import { usePageReady } from "@/motion/hooks/usePageReady";
import { ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG } from "@/motion/tokens";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

interface HeaderProps {
  menuOpen: boolean;
  onOpenMenu: () => void;
  menuButtonRef: React.RefObject<HTMLButtonElement | null>;
}

export function Header({ menuOpen, onOpenMenu, menuButtonRef }: HeaderProps) {
  const pathname = usePathname();
  const pageReady = usePageReady();
  const headerRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const menuOpenRef = useRef<boolean>(menuOpen);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [theme, setTheme] = useState<"light" | "forest">("light");

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  // Reset open dropdown when route changes.
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setOpenDropdown(null));
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  // Sync M9 theme from documentElement dataset updated by Section triggers.
  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => {
      const surface = root.dataset.headerTheme;
      setTheme(surface === "forest" ? "forest" : "light");
    };
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-header-theme"],
    });
    return () => observer.disconnect();
  }, []);

  // Entrance on pageReady (no ScrollTriggers recreated here).
  useGSAP(
    () => {
      registerGsap();
      const header = headerRef.current;
      if (!header) return;
      const reduced = window.matchMedia(MOTION_CONFIG.reducedMotionQuery).matches;
      if (reduced) {
        gsap.set(header, { yPercent: 0, opacity: 1 });
        return;
      }
      if (pageReady) {
        gsap.fromTo(
          header,
          { yPercent: -100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: DUR.ui,
            ease: EASE.out,
            clearProps: "opacity",
          },
        );
      }
    },
    { scope: headerRef, dependencies: [pageReady], revertOnUpdate: true },
  );

  // Global M18 (hide/show) & M20 (scroll progress) triggers live once for app lifetime.
  useEffect(() => {
    registerGsap();
    const header = headerRef.current;
    const bg = bgRef.current;
    const progress = progressRef.current;
    if (!header || !bg || !progress) return;

    const reduced = window.matchMedia(MOTION_CONFIG.reducedMotionQuery).matches;
    gsap.set(progress, { scaleX: 0 });
    if (reduced) {
      gsap.set(bg, { opacity: 1 });
    }

    let cancelled = false;
    let progressTrigger: { kill: () => void } | null = null;
    let visibilityTrigger: { kill: () => void } | null = null;

    void ensureScrollTrigger().then((ScrollTrigger) => {
      if (cancelled) return;

      progressTrigger = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          gsap.set(progress, { scaleX: self.progress });
        },
      });

      if (reduced) return;

      let hidden = false;
      visibilityTrigger = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const scrollY = self.scroll();
          const solid = scrollY > MOTION_CONFIG.headerSolidScrollPx;

          gsap.to(bg, {
            opacity: solid ? 1 : 0,
            duration: DUR.micro,
            ease: EASE.hover,
            overwrite: "auto",
          });

          if (menuOpenRef.current) return;

          if (
            self.direction === 1 &&
            scrollY > MOTION_CONFIG.headerHideScrollPx &&
            !hidden
          ) {
            hidden = true;
            gsap.to(header, {
              yPercent: -100,
              duration: DUR.ui,
              ease: EASE.out,
              overwrite: "auto",
            });
          } else if (
            (self.direction === -1 || scrollY <= MOTION_CONFIG.headerSolidScrollPx) &&
            hidden
          ) {
            hidden = false;
            gsap.to(header, {
              yPercent: 0,
              duration: DUR.ui,
              ease: EASE.out,
              overwrite: "auto",
            });
          }
        },
      });
    });

    return () => {
      cancelled = true;
      progressTrigger?.kill();
      visibilityTrigger?.kill();
    };
  }, []);

  const isForestTheme = theme === "forest";
  const activeDivision = SERVICE_DIVISIONS.find((d) => d.id === openDropdown);

  return (
    <header
      ref={headerRef}
      data-inert-when-menu=""
      data-surface={isForestTheme ? "forest" : "white"}
      onMouseLeave={() => setOpenDropdown(null)}
      className={`fixed top-0 right-0 left-0 z-30 transition-colors duration-[800ms] ${
        isForestTheme ? "text-white" : "text-forest"
      }`}
    >
      <div
        ref={bgRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 border-b transition-colors duration-[800ms] ${
          isForestTheme ? "bg-forest/95 border-white/15" : "border-forest/15 bg-white/95"
        }`}
      />

      <div className="vva-container relative flex h-20 items-center justify-between gap-4">
        <TransitionLink
          href="/"
          data-cursor="link"
          className="flex flex-col leading-none"
        >
          <span className="font-serif text-2xl tracking-[0.06em]">
            {BRAND_FACTS.shortName}
          </span>
          <span className="mt-1 font-sans text-[10px] tracking-[0.18em] uppercase opacity-80">
            {BRAND_FACTS.descriptor}
          </span>
        </TransitionLink>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {SERVICE_DIVISIONS.map((division) => (
            <div
              key={division.id}
              onMouseEnter={() => setOpenDropdown(division.id)}
              className="relative"
            >
              <TransitionLink
                href={division.href}
                onFocus={() => setOpenDropdown(division.id)}
                data-cursor="link"
                className="inline-flex items-center gap-1.5 py-2 font-sans text-xs tracking-[0.16em] uppercase"
              >
                <span>{division.label}</span>
                <LineIcon name="chevron-down" className="h-3.5 w-3.5 opacity-70" />
              </TransitionLink>
            </div>
          ))}

          <TransitionLink
            href="/projects"
            onMouseEnter={() => setOpenDropdown(null)}
            data-cursor="link"
            className="py-2 font-sans text-xs tracking-[0.16em] uppercase"
          >
            Projects
          </TransitionLink>
          <TransitionLink
            href="/about"
            onMouseEnter={() => setOpenDropdown(null)}
            data-cursor="link"
            className="py-2 font-sans text-xs tracking-[0.16em] uppercase"
          >
            About
          </TransitionLink>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden sm:block">
            <PrimaryButton
              href="/contact"
              label={BRAND_FACTS.shortCta}
              inverted={isForestTheme}
              analyticsEvent="book_consultation_click"
              ctaLocation="header"
              pageName={pathname}
              className="h-11 min-w-0 px-5"
            />
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="vva-menu-overlay"
            aria-label="Open navigation menu"
            onClick={onOpenMenu}
            data-cursor="link"
            className="hover:border-gold inline-flex h-11 items-center gap-2 border border-current/25 px-4 font-sans text-xs tracking-[0.16em] uppercase transition-colors"
          >
            <LineIcon name="menu" className="h-4 w-4" />
            <span>Menu</span>
          </button>
        </div>
      </div>

      {activeDivision ? (
        <div
          className={`border-b py-6 backdrop-blur-sm ${
            isForestTheme
              ? "bg-forest border-white/15 text-white"
              : "border-forest/15 text-forest bg-white"
          }`}
        >
          <div className="vva-container">
            <div className="grid grid-cols-12 items-start gap-6">
              <div className="col-span-4">
                <p className="font-sans text-xs tracking-[0.18em] uppercase opacity-70">
                  {activeDivision.number} &mdash; Division
                </p>
                <p className="mt-2 font-serif text-2xl">{activeDivision.label}</p>
                <p className="mt-2 max-w-sm text-sm opacity-80">
                  {activeDivision.summary}
                </p>
              </div>
              <ul className="col-span-8 grid grid-cols-2 gap-x-8 gap-y-3">
                {activeDivision.subpages.map((sub) => (
                  <li key={sub.slug}>
                    <TransitionLink
                      href={sub.href}
                      onClick={() => setOpenDropdown(null)}
                      data-cursor="link"
                      className="hover:text-gold block border-b border-current/10 py-1.5 text-sm transition-colors"
                    >
                      {sub.label}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : null}

      <div
        ref={progressRef}
        aria-hidden="true"
        className="bg-gold absolute right-0 bottom-0 left-0 h-px origin-left will-change-transform"
      />
    </header>
  );
}
