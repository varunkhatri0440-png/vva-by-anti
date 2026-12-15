"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { SERVICE_DIVISIONS } from "@/lib/siteConfig";
import { TransitionLink } from "@/motion/transitions/TransitionLink";
import { scrollToTarget } from "@/motion/lenisStore";
import { ensureScrollTrigger, scheduleScrollTriggerRefresh } from "@/motion/registerGsap";
import { STUDIO, EASE } from "@/motion/tokens";
import { PlaceholderImage } from "@/components/primitives/PlaceholderImage";

export function ServicesTriptych() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    (_, safe) => {
      const el = root.current;
      if (!el || !safe || document.documentElement.matches(".motion-lite,.motion-failed"))
        return;
      let disposed = false;
      const mm = gsap.matchMedia();
      const init = safe(() => {
        mm.add(STUDIO.pin, () => {
          const stage = el.querySelector<HTMLElement>(".division-stage")!;
          const track = el.querySelector<HTMLElement>(".division-track")!;
          const cards = Array.from(track.children) as HTMLElement[];
          el.dataset.pinned = "true";
          if (
            cards.some(
              (card) =>
                card.scrollHeight >
                stage.clientHeight - parseFloat(getComputedStyle(stage).paddingTop),
            )
          ) {
            delete el.dataset.pinned;
            return;
          }
          const buttons = Array.from(
            el.querySelectorAll<HTMLButtonElement>(".tour-tabs button"),
          );
          const tl = gsap.timeline({
            defaults: { ease: EASE.scrub },
            scrollTrigger: {
              trigger: el,
              start: STUDIO.tourStart,
              end: STUDIO.tourEnd,
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: ({ progress }) => {
                const index = Math.round(progress * (cards.length - 1));
                buttons.forEach((button, i) =>
                  button.setAttribute("aria-pressed", String(i === index)),
                );
              },
            },
          });
          cards.slice(1).forEach((_, i) => {
            tl.to(
              track,
              { xPercent: -100 * (i + 1), duration: STUDIO.tourTravel, ease: EASE.inOut },
              STUDIO.tourRest + i * (STUDIO.tourRest + STUDIO.tourTravel),
            );
          });
          tl.fromTo(
            el.querySelector(".division-meter"),
            { scaleX: 1 / cards.length },
            { scaleX: 1, duration: tl.duration() + STUDIO.tourRest },
            0,
          );
          const jump = (index: number, immediate: boolean) => {
            const st = tl.scrollTrigger!;
            scrollToTarget(
              st.start + ((st.end - st.start) * index) / (cards.length - 1),
              { immediate },
            );
          };
          scheduleScrollTriggerRefresh();
          if ("fonts" in document) {
            void document.fonts.ready.then(() => {
              if (!disposed) scheduleScrollTriggerRefresh();
            });
          }
          const choose = (event: MouseEvent) =>
            jump(buttons.indexOf(event.currentTarget as HTMLButtonElement), false);
          buttons.forEach((button) => button.addEventListener("click", choose));
          const follow = (e: FocusEvent) => {
            const index = cards.findIndex((card) => card.contains(e.target as Node));
            if (index < 0 || !(e.target as Element).matches(":focus-visible")) return;
            jump(index, true);
          };
          track.addEventListener("focusin", follow);
          return () => {
            buttons.forEach((button) => button.removeEventListener("click", choose));
            track.removeEventListener("focusin", follow);
            delete el.dataset.pinned;
          };
        });
      });
      void ensureScrollTrigger().then(() => {
        if (!disposed) init();
      });
      return () => {
        disposed = true;
        mm.revert();
      };
    },
    { scope: root },
  );
  return (
    <div ref={root} className="division-tour">
      <div className="division-stage">
        <div className="tour-tabs" role="group" aria-label="Jump to a service">
          {SERVICE_DIVISIONS.map((d, i) => (
            <button type="button" key={d.id} aria-pressed={i === 0}>
              {d.label}
            </button>
          ))}
        </div>
        <div className="division-track">
          {SERVICE_DIVISIONS.map((d) => (
            <article key={d.id}>
              <div>
                <p className="kicker">{d.number} / 03</p>
                <h3>
                  <TransitionLink href={d.href}>
                    {d.label} <span aria-hidden="true">&#8599;</span>
                  </TransitionLink>
                </h3>
                <p className="mt-4 max-w-md">{d.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm">
                  {d.subpages.slice(0, 3).map((s) => (
                    <li key={s.href}>
                      <TransitionLink
                        href={s.href}
                        className="underline underline-offset-4"
                      >
                        {s.label}
                      </TransitionLink>
                    </li>
                  ))}
                </ul>
              </div>
              <PlaceholderImage slot={`home-division-${d.id}`} aspect="3:2" />
            </article>
          ))}
        </div>
        <div className="division-rail" aria-hidden="true">
          <div className="division-meter" />
        </div>
      </div>
    </div>
  );
}
