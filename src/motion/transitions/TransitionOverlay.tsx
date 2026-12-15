export function TransitionOverlay() {
  return (
    <div
      className="vva-overlay pointer-events-none fixed inset-0 z-40 overflow-hidden"
      aria-hidden="true"
    >
      {/* Editorial louver panels (Mode C default) */}
      <div className="vva-panels absolute inset-0 flex">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="vva-panel bg-forest -mr-px h-full w-[calc(20%+1px)] origin-bottom opacity-0"
          />
        ))}
      </div>

      {/* Warm travertine split aperture wings (Mode A division routes) */}
      <div className="vva-wing-left bg-beige absolute inset-y-0 left-0 w-1/2 origin-left opacity-0 will-change-transform" />
      <div className="vva-wing-right bg-beige absolute inset-y-0 right-0 w-1/2 origin-right opacity-0 will-change-transform" />

      {/* Forest monolith gate (Mode B contact consultation route) */}
      <div className="vva-monolith bg-forest absolute inset-0 opacity-0 will-change-[clip-path]" />

      {/* Warm travertine split aperture wings (Mode A division routes) */}
      <div className="vva-wing-left bg-beige absolute inset-y-0 left-0 w-1/2 origin-left opacity-0 will-change-transform" />
      <div className="vva-wing-right bg-beige absolute inset-y-0 right-0 w-1/2 origin-right opacity-0 will-change-transform" />

      {/* Forest monolith gate (Mode B contact consultation route) */}
      <div className="vva-monolith bg-forest absolute inset-0 opacity-0 will-change-[clip-path]" />

      <div className="vva-label absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <span className="vva-overlay-eyebrow text-beige font-sans text-xs tracking-[0.18em] uppercase opacity-0">
          VVA Interiors &amp; Architects
        </span>
        <div className="vva-hairline bg-gold my-5 h-px w-full max-w-md origin-left opacity-0" />
        <div className="overflow-hidden">
          <h2 className="vva-title text-h2 font-serif leading-[1.08] text-white opacity-0" />
        </div>
      </div>

      <div className="vva-frame-layer pointer-events-none fixed inset-0 z-50" />
    </div>
  );
}
