import type Lenis from "lenis";

let activeLenis: Lenis | null = null;

export function registerLenis(instance: Lenis | null): void {
  activeLenis = instance;
}

export function getLenis(): Lenis | null {
  return activeLenis;
}

export function stopLenis(): void {
  activeLenis?.stop();
}

export function startLenis(): void {
  activeLenis?.start();
}

export function scrollToTarget(
  target: string | number | HTMLElement,
  options?: { offset?: number; immediate?: boolean },
): void {
  if (activeLenis) {
    activeLenis.scrollTo(target, {
      offset: options?.offset ?? 0,
      immediate: options?.immediate ?? false,
    });
    return;
  }

  if (typeof window === "undefined") return;

  if (typeof target === "number") {
    window.scrollTo({
      top: target + (options?.offset ?? 0),
      behavior: options?.immediate ? "auto" : "smooth",
    });
    return;
  }

  const element =
    typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;

  if (!element) return;

  const top =
    element.getBoundingClientRect().top + window.scrollY + (options?.offset ?? 0);
  window.scrollTo({
    top,
    behavior: options?.immediate ? "auto" : "smooth",
  });
}
