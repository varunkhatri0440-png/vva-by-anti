"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { TransitionRouter } from "next-transition-router";
import { gsap } from "gsap";
import { setPageReady } from "@/motion/hooks/usePageReady";
import { scrollToTarget, startLenis, stopLenis } from "@/motion/lenisStore";
import { ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";
import { DIST, DUR, EASE, MOTION_CONFIG, STAGGER } from "@/motion/tokens";
import {
  clearTransitionVariant,
  consumePopstate,
  eyebrowForRoute,
  getTransitionVariant,
  isContactRoute,
  isDivisionRoute,
  markPopstate,
  runMenuResetIfRegistered,
  setTransitionVariant,
  titleForRoute,
} from "@/motion/transitions/transitionStore";

interface TransitionProviderProps {
  children: React.ReactNode;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(MOTION_CONFIG.reducedMotionQuery).matches;
}

function isMotionLite(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("motion-lite");
}

function lockPage(): void {
  stopLenis();
  const root = document.documentElement;
  root.setAttribute("data-transitioning", "true");
  const overlay = document.querySelector<HTMLElement>(".vva-overlay");
  if (overlay) {
    overlay.style.pointerEvents = "auto";
  }
  const panels = document.querySelectorAll<HTMLElement>(".vva-panel");
  panels.forEach((panel) => {
    panel.style.willChange = "transform";
  });
}

function unlockPage(): void {
  const root = document.documentElement;
  root.removeAttribute("data-transitioning");
  const overlay = document.querySelector<HTMLElement>(".vva-overlay");
  if (overlay) {
    overlay.style.pointerEvents = "none";
  }
  const panels = document.querySelectorAll<HTMLElement>(".vva-panel");
  panels.forEach((panel) => {
    panel.style.willChange = "auto";
    gsap.set(panel, { scaleY: 0, opacity: 0 });
  });
  gsap.set(".vva-wing-left", { scaleX: 0, opacity: 0 });
  gsap.set(".vva-wing-right", { scaleX: 0, opacity: 0 });
  gsap.set(".vva-monolith", {
    clipPath: "inset(100% 0% 0% 0%)",
    opacity: 0,
  });
  gsap.set(".vva-hairline", { scaleX: 0, opacity: 0 });
  gsap.set(".vva-overlay-eyebrow", { opacity: 0, color: "#E8E2D6" });
  gsap.set(".vva-title", { yPercent: 110, opacity: 0, color: "#FFFFFF" });
  gsap.set("main", { clearProps: "transform,opacity" });
  clearTransitionVariant();
  startLenis();
}

function scrollToTopNow(): void {
  if (consumePopstate()) return;
  scrollToTarget(0, { immediate: true });
}

function focusMainHeading(): void {
  const heading = document.querySelector<HTMLElement>("main h1");
  if (heading) {
    if (!heading.hasAttribute("tabindex")) {
      heading.setAttribute("tabindex", "-1");
    }
    heading.focus({ preventScroll: true });
    return;
  }

  const mainEl = document.querySelector<HTMLElement>("main");
  if (mainEl) {
    mainEl.focus({ preventScroll: true });
  }
}

function configureOverlayTheme(to?: string): "contact" | "division" | "default" {
  const eyebrowEl = document.querySelector<HTMLElement>(".vva-overlay-eyebrow");
  const titleEl = document.querySelector<HTMLElement>(".vva-title");
  const hairlineEl = document.querySelector<HTMLElement>(".vva-hairline");

  const contact = isContactRoute(to);
  const division = !contact && isDivisionRoute(to);
  const mode = contact ? "contact" : division ? "division" : "default";

  setTransitionVariant(mode);

  if (eyebrowEl) {
    eyebrowEl.textContent = eyebrowForRoute(to);
    eyebrowEl.style.color = division ? "#173F30" : "#E8E2D6";
  }
  if (titleEl) {
    titleEl.textContent = titleForRoute(to);
    titleEl.style.color = division ? "#173F30" : "#FFFFFF";
  }
  if (hairlineEl) {
    hairlineEl.style.height = contact ? "2px" : "1px";
    hairlineEl.style.backgroundColor = division ? "#173F30" : "#B49A72";
  }

  return mode;
}

export function TransitionProvider({ children }: TransitionProviderProps) {
  const pathname = usePathname();
  const prevPathnameRef = useRef<string>(pathname);
  const routerTransitionActiveRef = useRef<boolean>(false);

  useEffect(() => {
    registerGsap();
    gsap.set(".vva-panel", { scaleY: 0, opacity: 0 });
    gsap.set(".vva-wing-left", { scaleX: 0, opacity: 0 });
    gsap.set(".vva-wing-right", { scaleX: 0, opacity: 0 });
    gsap.set(".vva-monolith", {
      clipPath: "inset(100% 0% 0% 0%)",
      opacity: 0,
    });
    gsap.set(".vva-hairline", { scaleX: 0, opacity: 0 });
    gsap.set(".vva-overlay-eyebrow", { opacity: 0 });
    gsap.set(".vva-title", { yPercent: 110, opacity: 0 });

    const onDocumentClick = (event: MouseEvent) => {
      if (!document.documentElement.hasAttribute("data-transitioning")) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("a[href]")) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    const onPopstate = () => {
      markPopstate();
    };

    document.addEventListener("click", onDocumentClick, true);
    window.addEventListener("popstate", onPopstate);

    return () => {
      document.removeEventListener("click", onDocumentClick, true);
      window.removeEventListener("popstate", onPopstate);
    };
  }, []);

  useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    if (routerTransitionActiveRef.current) return;

    const wasPopstate = consumePopstate();
    if (!wasPopstate) return;

    setPageReady(true);
    focusMainHeading();

    if (prefersReducedMotion()) {
      void ensureScrollTrigger().then((ScrollTrigger) => {
        window.requestAnimationFrame(() =>
          window.requestAnimationFrame(() => ScrollTrigger.refresh()),
        );
      });
      return;
    }

    const tween = gsap.fromTo(
      "main",
      { opacity: 0.7 },
      {
        opacity: 1,
        duration: DUR.ui,
        ease: EASE.out,
        clearProps: "opacity",
        onComplete: () => {
          void ensureScrollTrigger().then((ScrollTrigger) => {
            window.requestAnimationFrame(() =>
              window.requestAnimationFrame(() => ScrollTrigger.refresh()),
            );
          });
        },
      },
    );

    return () => {
      tween.kill();
    };
  }, [pathname]);

  const leave = useCallback(async (next: () => void, _from?: string, to?: string) => {
    registerGsap();
    routerTransitionActiveRef.current = true;

    if (prefersReducedMotion()) {
      lockPage();
      const tween = gsap.to("main", {
        opacity: 0,
        duration: DUR.reducedFade,
        ease: EASE.soft,
        onComplete: next,
      });
      return () => tween.kill();
    }

    if (getTransitionVariant() === "frame") {
      const { runSharedFrameLeave } = await import("@/motion/transitions/sharedFrame");
      return runSharedFrameLeave(next, lockPage);
    }

    lockPage();
    const mode = configureOverlayTheme(to);
    const lite = isMotionLite();
    const tl = gsap.timeline({ onComplete: next });

    tl.to(
      "main",
      {
        y: DIST.leaveY,
        opacity: 0.45,
        duration: DUR.stepOut,
        ease: EASE.leave,
      },
      0,
    );

    if (mode === "division") {
      tl.fromTo(
        [".vva-wing-left", ".vva-wing-right"],
        { scaleX: 0, opacity: 1 },
        {
          scaleX: 1,
          duration: lite ? DUR.ui : DUR.panelShutter,
          ease: EASE.inOut,
          stagger: 0.04,
        },
        0,
      );
    } else if (mode === "contact") {
      tl.fromTo(
        ".vva-monolith",
        { clipPath: "inset(100% 0% 0% 0%)", opacity: 1 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: lite ? DUR.ui : DUR.panelShutter,
          ease: EASE.inOut,
        },
        0,
      );
    } else {
      tl.set(".vva-panel", { transformOrigin: "50% 100%", opacity: 1 }, 0).fromTo(
        ".vva-panel",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: lite ? DUR.ui : DUR.panelShutter,
          ease: EASE.inOut,
          stagger: lite ? 0 : { each: STAGGER.shutters, from: "center" },
        },
        0,
      );
    }

    tl.fromTo(
      ".vva-hairline",
      { scaleX: 0, opacity: 1, transformOrigin: "0% 50%" },
      { scaleX: 1, opacity: 1, duration: DUR.ui, ease: EASE.out },
      0.35,
    )
      .fromTo(
        ".vva-overlay-eyebrow",
        { opacity: 0 },
        { opacity: 1, duration: DUR.ui, ease: EASE.out },
        0.35,
      )
      .fromTo(
        ".vva-title",
        { yPercent: 110, opacity: 1 },
        { yPercent: 0, opacity: 1, duration: DUR.ui, ease: EASE.out },
        0.35,
      );

    return () => {
      tl.kill();
    };
  }, []);

  const enter = useCallback(async (next: () => void) => {
    registerGsap();

    const finish = () => {
      routerTransitionActiveRef.current = false;
      unlockPage();
      focusMainHeading();
      next();
      void ensureScrollTrigger().then((ScrollTrigger) => {
        window.requestAnimationFrame(() => ScrollTrigger.refresh());
      });
    };

    if (prefersReducedMotion()) {
      scrollToTopNow();
      runMenuResetIfRegistered();
      setPageReady(true);
      void ensureScrollTrigger().then((ScrollTrigger) => {
        window.requestAnimationFrame(() =>
          window.requestAnimationFrame(() => ScrollTrigger.refresh()),
        );
      });
      const tween = gsap.fromTo(
        "main",
        { opacity: 0 },
        {
          opacity: 1,
          duration: DUR.reducedFade,
          ease: EASE.soft,
          clearProps: "opacity",
          onComplete: finish,
        },
      );
      return () => {
        tween.kill();
      };
    }

    const activeMode = getTransitionVariant();

    const runT2Enter = (): (() => void) => {
      const lite = isMotionLite();
      setPageReady(false);

      const tl = gsap.timeline({ onComplete: finish });
      tl.call(
        () => {
          runMenuResetIfRegistered();
          scrollToTopNow();
          gsap.set("main", { clearProps: "transform,opacity" });
        },
        [],
        0,
      )
        .to(
          ".vva-title",
          {
            yPercent: -125,
            opacity: 0,
            duration: DUR.panelTextOut,
            ease: EASE.inOut,
          },
          0,
        )
        .to(
          ".vva-overlay-eyebrow",
          {
            opacity: 0,
            duration: DUR.panelTextOut,
            ease: EASE.inOut,
          },
          0,
        )
        .set(".vva-hairline", { transformOrigin: "100% 50%" }, 0)
        .to(
          ".vva-hairline",
          {
            scaleX: 0,
            duration: DUR.panelTextOut,
            ease: EASE.inOut,
          },
          0,
        );

      if (activeMode === "division") {
        tl.to(
          [".vva-wing-left", ".vva-wing-right"],
          {
            scaleX: 0,
            duration: lite ? DUR.ui : DUR.panelShutter,
            ease: EASE.inOut,
            stagger: 0.04,
          },
          0.22,
        );
      } else if (activeMode === "contact") {
        tl.to(
          ".vva-monolith",
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: lite ? DUR.ui : DUR.panelShutter,
            ease: EASE.inOut,
          },
          0.22,
        );
      } else {
        tl.set(".vva-panel", { transformOrigin: "50% 0%" }, 0.2).to(
          ".vva-panel",
          {
            scaleY: 0,
            duration: lite ? DUR.ui : DUR.panelShutter,
            ease: EASE.inOut,
            stagger: lite ? 0 : { each: STAGGER.shutters, from: "edges" },
          },
          0.25,
        );
      }

      tl.call(
        () => {
          setPageReady(true);
        },
        [],
        0.38,
      );

      return () => {
        tl.kill();
      };
    };

    if (activeMode === "frame") {
      const { runSharedFrameEnter } = await import("@/motion/transitions/sharedFrame");
      return runSharedFrameEnter(finish, {
        scrollToTopNow,
        unlockPage: () => {
          routerTransitionActiveRef.current = false;
          unlockPage();
        },
        setPageReady,
        focusMainHeading,
        fallbackEnter: runT2Enter,
      });
    }

    return runT2Enter();
  }, []);

  return (
    <TransitionRouter auto leave={leave} enter={enter}>
      {children}
    </TransitionRouter>
  );
}
