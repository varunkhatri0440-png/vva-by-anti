"use client";
import { useCallback, useRef } from "react";
import { TransitionRouter } from "next-transition-router";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { setPageReady } from "@/motion/hooks/usePageReady";
import { scrollToTarget, startLenis, stopLenis } from "@/motion/lenisStore";
import { registerGsap, scheduleScrollTriggerRefresh } from "@/motion/registerGsap";
import { DUR, EASE, MOTION_CONFIG, STUDIO } from "@/motion/tokens";
import {
  clearTransitionVariant,
  getSharedFrame,
  getTransitionVariant,
  setSharedFrame,
  titleForRoute,
} from "./transitionStore";
import { runSharedFrameEnter, runSharedFrameLeave } from "./sharedFrame";

type Cut = keyof typeof STUDIO.routeMask;
function cutFor(href: string): Cut {
  const path = new URL(href, window.location.href).pathname;
  if (path.split("/").filter(Boolean).length > 1) return "detail";
  switch (path) {
    case "/":
      return "home";
    case "/interior-design":
      return "interior";
    case "/architecture":
      return "architecture";
    case "/construction":
      return "construction";
    case "/process":
      return "process";
    case "/contact":
      return "contact";
    case "/projects":
      return "archive";
    case "/insights":
      return "journal";
    case "/sustainability":
      return "light";
    default:
      return "studio";
  }
}
function focusHeading() {
  const target =
    document.querySelector<HTMLElement>("main h1") ?? document.querySelector("main");
  if (target) {
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
}
function scrollToTop() {
  const fragment = window.location.hash.slice(1);
  scrollToTarget(fragment ? (document.getElementById(fragment) ?? 0) : 0, {
    immediate: true,
  });
}
function reduced() {
  return window.matchMedia(MOTION_CONFIG.reducedMotionQuery).matches;
}
function release() {
  const html = document.documentElement;
  delete html.dataset.transitioning;
  delete html.dataset.cut;
  document.querySelector<HTMLElement>(".vva-curtain")?.removeAttribute("style");
  document.querySelector<HTMLElement>("main")?.style.removeProperty("opacity");
  clearTransitionVariant();
  setSharedFrame(null);
  setPageReady(true);
  if (!html.dataset.menuOpen) startLenis();
}
export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const active = useRef<gsap.core.Animation | null>(null);
  const safety = useRef<number>(0);
  const { contextSafe } = useGSAP(() => {
    registerGsap();
    const onHistory = () => {
      window.clearTimeout(safety.current);
      active.current?.kill();
      release();
      scheduleScrollTriggerRefresh();
    };
    window.addEventListener("popstate", onHistory);
    return () => {
      window.removeEventListener("popstate", onHistory);
      window.clearTimeout(safety.current);
      active.current?.kill();
      release();
    };
  }, []);
  const leave = useCallback(
    (next: () => void, _from?: string, to = "/") => {
      const html = document.documentElement;
      const cut = cutFor(to);
      html.dataset.transitioning = "true";
      html.dataset.cut = cut;
      stopLenis();
      window.clearTimeout(safety.current);
      safety.current = window.setTimeout(() => {
        if (html.dataset.transitioning) {
          active.current?.kill();
          release();
          if (new URL(to, location.href).pathname !== location.pathname)
            location.assign(to);
        }
      }, DUR.failsafeMs);
      if (!reduced() && getTransitionVariant() === "frame" && getSharedFrame()) {
        return contextSafe(() => runSharedFrameLeave(next, stopLenis))();
      }
      const title = document.querySelector<HTMLElement>(".vva-title");
      const rule = document.querySelector<HTMLElement>(".vva-hairline");
      if (title) title.textContent = cut === "home" ? "VVA" : titleForRoute(to);
      if (rule) rule.style.height = cut === "contact" ? "2px" : "1px";
      return contextSafe(() => {
        const swap = () => {
          setPageReady(false);
          next();
        };
        const tl = gsap.timeline({ onComplete: swap });
        active.current = tl;
        if (reduced()) {
          tl.to("main", { opacity: 0, duration: DUR.reducedFade, ease: EASE.soft });
        } else {
          const [from] = STUDIO.routeMask[cut];
          tl.fromTo(
            ".vva-curtain",
            { clipPath: from, opacity: 1 },
            {
              clipPath: from.startsWith("circle") ? STUDIO.fullCircle : STUDIO.viewTo,
              duration: STUDIO.routeCover,
              ease: EASE.inOut,
            },
          )
            .fromTo(
              ".vva-label",
              { opacity: 0 },
              { opacity: 1, duration: DUR.micro, ease: EASE.soft },
              DUR.micro,
            )
            .fromTo(
              ".vva-hairline",
              { scaleX: 0 },
              { scaleX: 1, duration: DUR.micro, ease: EASE.out },
              DUR.micro,
            );
        }
        return () => {
          tl.kill();
        };
      })();
    },
    [contextSafe],
  );

  const enter = useCallback(
    (next: () => void) => {
      const cut = document.documentElement.dataset.cut as Cut | undefined;
      const finish = () => {
        window.clearTimeout(safety.current);
        release();
        focusHeading();
        scheduleScrollTriggerRefresh();
        next();
        requestAnimationFrame(() => {
          if (!document.activeElement || document.activeElement === document.body) {
            focusHeading();
          }
        });
      };
      const runEnter = contextSafe(() => {
        scrollToTop();
        setPageReady(true);
        const tl = gsap.timeline({ onComplete: finish });
        active.current = tl;
        if (
          reduced() ||
          !cut ||
          !document.querySelector<HTMLElement>(".vva-curtain")?.style.opacity
        ) {
          document.querySelector<HTMLElement>(".vva-curtain")?.removeAttribute("style");
          tl.fromTo(
            "main",
            { opacity: 0 },
            { opacity: 1, duration: DUR.reducedFade, ease: EASE.soft },
          );
        } else {
          tl.to(".vva-label", {
            opacity: 0,
            duration: DUR.reducedFade,
            ease: EASE.leave,
          }).to(
            ".vva-curtain",
            {
              clipPath: STUDIO.routeMask[cut][1],
              duration: STUDIO.routeOpen,
              ease: EASE.inOut,
            },
            0,
          );
        }
        return () => {
          tl.kill();
        };
      });
      if (getSharedFrame() && getTransitionVariant() === "frame" && !reduced()) {
        return contextSafe(() =>
          runSharedFrameEnter(finish, {
            scrollToTopNow: scrollToTop,
            unlockPage: release,
            setPageReady,
            focusMainHeading: focusHeading,
            fallbackEnter: runEnter,
          }),
        )();
      }
      return runEnter();
    },
    [contextSafe],
  );
  return (
    <TransitionRouter leave={leave} enter={enter}>
      {children}
    </TransitionRouter>
  );
}
