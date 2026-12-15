"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { LineIcon } from "@/components/primitives/LineIcon";
import { ArchitectureDatumStudy } from "@/components/studies/ArchitectureDatumStudy";
import { ConstructionTectonicStudy } from "@/components/studies/ConstructionTectonicStudy";
import { InteriorGalleryStudy } from "@/components/studies/InteriorGalleryStudy";
import { SERVICE_DIVISIONS } from "@/lib/siteConfig";
import { scrollToTarget } from "@/motion/lenisStore";
import { ensureScrollTrigger, scheduleScrollTriggerRefresh } from "@/motion/registerGsap";
import { EASE, STUDIO } from "@/motion/tokens";
import { TransitionLink } from "@/motion/transitions/TransitionLink";

const DIVISION_DISCIPLINES: Record<string, string> = {
  "interior-design": "Spatial Craft",
  architecture: "Masterplanning",
  construction: "Site Engineering",
};

function DivisionIllustration({ id }: { id: string }) {
  switch (id) {
    case "architecture":
      return <ArchitectureDatumStudy tone="light" />;
    case "construction":
      return <ConstructionTectonicStudy />;
    case "interior-design":
    default:
      return <InteriorGalleryStudy />;
  }
}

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
          const counter = el.querySelector<HTMLElement>("[data-tour-counter]");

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
                if (counter) {
                  counter.textContent = `${String(index + 1).padStart(2, "0")} / 03`;
                }
              },
            },
          });

          cards.slice(1).forEach((_, i) => {
            const at = STUDIO.tourRest + i * (STUDIO.tourRest + STUDIO.tourTravel);
            tl.to(
              track,
              {
                xPercent: -100 * (i + 1),
                duration: STUDIO.tourTravel,
                ease: EASE.inOut,
              },
              at,
            );

            // Subtle architectural layer breathing inside each incoming 3D study
            const layers = cards[i + 1]?.querySelectorAll<SVGElement>("[data-study-layer]");
            if (layers && layers.length > 0) {
              tl.fromTo(
                layers,
                { y: 14, opacity: 0.72 },
                {
                  y: 0,
                  opacity: 1,
                  duration: STUDIO.tourTravel,
                  stagger: 0.06,
                  ease: EASE.out,
                },
                at + 0.08,
              );
            }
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

          const choose = (event: MouseEvent) =>
            jump(buttons.indexOf(event.currentTarget as HTMLButtonElement), false);

          buttons.forEach((button) => button.addEventListener("click", choose));

          const follow = (e: FocusEvent) => {
            const index = cards.findIndex((card) => card.contains(e.target as Node));
            if (index < 0 || !(e.target as Element).matches(":focus-visible")) return;
            jump(index, true);
          };

          track.addEventListener("focusin", follow);
          scheduleScrollTriggerRefresh();
          if ("fonts" in document) {
            void document.fonts.ready.then(() => {
              if (!disposed) scheduleScrollTriggerRefresh();
            });
          }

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
        <div className="tour-header">
          <div className="tour-tabs" role="group" aria-label="Jump to a service">
            {SERVICE_DIVISIONS.map((d, i) => (
              <button type="button" key={d.id} aria-pressed={i === 0}>
                {d.label}
              </button>
            ))}
          </div>
          <span className="tour-counter" data-tour-counter aria-hidden="true">
            01 / 03
          </span>
        </div>

        <div className="division-track">
          {SERVICE_DIVISIONS.map((d) => (
            <article key={d.id}>
              <div className="division-copy">
                <p className="kicker">
                  {d.number} / 03 <i className="dot" />{" "}
                  {DIVISION_DISCIPLINES[d.id] ?? "Practice"}
                </p>
                <h3>
                  <TransitionLink href={d.href} className="division-headline">
                    {d.label} <LineIcon name="arrow-up-right" className="division-arrow" />
                  </TransitionLink>
                </h3>
                <p className="division-summary">{d.summary}</p>
                <ul className="division-sublinks" aria-label={`${d.label} disciplines`}>
                  {d.subpages.slice(0, 3).map((s, idx) => (
                    <li key={s.href}>
                      <TransitionLink href={s.href}>
                        <span>{String(idx + 1).padStart(2, "0")}</span>
                        {s.label}
                        <LineIcon name="arrow-up-right" className="size-4" />
                      </TransitionLink>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="division-visual">
                <DivisionIllustration id={d.id} />
              </div>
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
