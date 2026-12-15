"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ensureScrollTrigger, registerGsap } from "@/motion/registerGsap";

interface PageShellProps {
  page: string;
  children: React.ReactNode;
  className?: string;
}

export function PageShell({ page, children, className }: PageShellProps) {
  const mainRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsap();

      let cancelled = false;
      let rafOne = 0;
      let rafTwo = 0;

      const scheduleRefresh = async () => {
        const ScrollTrigger = await ensureScrollTrigger();
        if (cancelled) return;
        rafOne = window.requestAnimationFrame(() => {
          rafTwo = window.requestAnimationFrame(() => {
            if (!cancelled) {
              ScrollTrigger.refresh();
            }
          });
        });
      };

      if (document.fonts && "ready" in document.fonts) {
        void document.fonts.ready.then(() => {
          if (!cancelled) {
            void scheduleRefresh();
          }
        });
      } else {
        void scheduleRefresh();
      }

      return () => {
        cancelled = true;
        window.cancelAnimationFrame(rafOne);
        window.cancelAnimationFrame(rafTwo);
      };
    },
    { scope: mainRef, dependencies: [page] },
  );

  return (
    <main
      ref={mainRef}
      id="main-content"
      data-page={page}
      tabIndex={-1}
      className={className}
    >
      {children}
    </main>
  );
}
