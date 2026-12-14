export function TransitionOverlay() {
  return (
    <div
      className="vva-overlay pointer-events-none fixed inset-0 z-40 overflow-hidden"
      aria-hidden="true"
    >
      <div className="vva-panels absolute inset-0 flex">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="vva-panel bg-forest -mr-px h-full w-[calc(20%+1px)] origin-bottom opacity-0"
          />
        ))}
      </div>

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
