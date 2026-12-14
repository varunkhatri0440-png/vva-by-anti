"use client";

export function SkipLink() {
  return (
    <a
      href="#main-content"
      data-transition-ignore="true"
      onClick={(event) => {
        event.preventDefault();
        const main = document.getElementById("main-content");
        if (main) {
          main.focus({ preventScroll: false });
          main.scrollIntoView({ behavior: "auto", block: "start" });
        }
      }}
      className="bg-forest focus:ring-gold sr-only text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-5 focus:py-3 focus:text-xs focus:tracking-[0.16em] focus:uppercase"
    >
      Skip to main content
    </a>
  );
}
