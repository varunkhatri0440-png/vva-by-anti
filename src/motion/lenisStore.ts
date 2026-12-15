import type Lenis from "lenis";

let activeLenis: Lenis | null = null;
let pendingScroll: {
  target: string | number | HTMLElement;
  options?: { offset?: number; immediate?: boolean };
  at: number;
} | null = null;

export function registerLenis(instance: Lenis | null): void {
  activeLenis = instance;
  if (instance && pendingScroll) {
    const next = pendingScroll;
    pendingScroll = null;
    if (Date.now() - next.at < 1500) {
      instance.scrollTo(next.target, {
        offset: next.options?.offset ?? 0,
        immediate: next.options?.immediate ?? false,
        force: next.options?.immediate,
      });
    }
    return;
  }
  if (!instance) {
    pendingScroll = null;
  }
}

export function getLenis(): Lenis | null {
  return activeLenis;
}

export function stopLenis(): void {
  pendingScroll = null;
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
    pendingScroll = null;
    activeLenis.scrollTo(target, {
      offset: options?.offset ?? 0,
      immediate: options?.immediate ?? false,
      force: options?.immediate,
    });
    return;
  }

  if (typeof window === "undefined") return;

  if (document.documentElement.classList.contains("js-motion")) {
    pendingScroll = { target, options, at: Date.now() };
  }

  if (typeof target === "number") {
    window.scrollTo({
      top: target + (options?.offset ?? 0),
      behavior:
        options?.immediate ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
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
    behavior:
      options?.immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
  });
}
