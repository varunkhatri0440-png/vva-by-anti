export function TransitionOverlay() {
  return (
    <div className="vva-overlay" aria-hidden="true">
      <div className="vva-curtain">
        <div className="vva-label">
          <span className="vva-title" />
          <div className="vva-hairline" />
        </div>
      </div>
      <div className="vva-frame-layer" />
    </div>
  );
}
