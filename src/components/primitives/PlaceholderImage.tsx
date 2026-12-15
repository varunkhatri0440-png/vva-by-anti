type AspectRatio = "16:9" | "3:2" | "4:5" | "1:1";

interface PlaceholderImageProps {
  aspect?: AspectRatio;
  label?: string;
  slot?: string;
  className?: string;
  tone?: "beige" | "forest";
}

const ASPECT_CLASS: Record<AspectRatio, string> = {
  "16:9": "aspect-video",
  "3:2": "aspect-[3/2]",
  "4:5": "aspect-[4/5]",
  "1:1": "aspect-square",
};

const ARCHITECTURAL_MOTIFS = [
  "M 46 244 L 354 244 M 70 54 H 330 V 244 H 70 Z M 110 244 V 120 A 40 40 0 0 1 190 120 V 244 M 210 244 V 120 A 40 40 0 0 1 290 120 V 244",
  "M 64 48 H 336 V 252 H 64 Z M 132 96 H 268 V 204 H 132 Z M 64 150 H 132 M 268 150 H 336 M 200 48 V 96 M 200 114 A 36 36 0 1 0 199.9 114 Z",
  "M 75 248 V 85 L 215 52 L 325 95 V 248 Z M 110 232 L 155 202 V 182 L 200 152 V 132 L 245 102 H 290 M 215 52 V 248",
  "M 60 72 H 340 V 232 H 60 Z M 85 168 H 315 V 220 H 85 Z M 142 72 V 168 M 200 72 V 168 M 258 72 V 168",
  "M 80 54 H 320 V 246 H 80 Z M 56 150 H 344 M 115 68 V 232 M 155 68 V 232 M 200 68 V 232 M 245 68 V 232 M 285 68 V 232",
  "M 146 96 H 254 V 204 H 146 Z M 90 150 H 310 M 200 44 V 256 M 200 62 A 88 88 0 1 0 199.9 62 Z",
] as const;

function selectMotifPath(slot = "default"): string {
  let hash = 0;
  for (let i = 0; i < slot.length; i += 1) {
    hash = (hash * 31 + slot.charCodeAt(i)) % ARCHITECTURAL_MOTIFS.length;
  }
  return ARCHITECTURAL_MOTIFS[hash] ?? ARCHITECTURAL_MOTIFS[0];
}

export function PlaceholderImage({
  aspect = "16:9",
  label = "Replace with VVA project image",
  slot,
  className = "",
  tone = "beige",
}: PlaceholderImageProps) {
  const isDark = tone === "forest";
  const motifPath = selectMotifPath(slot);

  return (
    <figure
      data-placeholder="vva-image"
      data-slot={slot}
      className={`group relative flex w-full flex-col justify-between overflow-hidden border transition-colors duration-500 ${
        isDark
          ? "border-gold/30 bg-forest text-white"
          : "border-forest/18 text-forest bg-[#EAE4D7]"
      } ${ASPECT_CLASS[aspect]} ${className}`}
      style={{
        backgroundImage: isDark
          ? "radial-gradient(circle at 75% 22%, rgba(180,154,114,0.20), transparent 56%), linear-gradient(150deg, #173F30 0%, #0E291F 100%)"
          : "radial-gradient(circle at 78% 18%, rgba(180,154,114,0.26), transparent 55%), linear-gradient(155deg, #EFE9DD 0%, #DFD6C5 100%)",
      }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M 28 0 V 300 M 372 0 V 300 M 0 26 H 400 M 0 274 H 400"
          stroke={isDark ? "rgba(232,226,214,0.16)" : "rgba(23,63,48,0.12)"}
          strokeWidth="0.6"
        />
        <path
          d={motifPath}
          stroke={isDark ? "rgba(180,154,114,0.55)" : "rgba(23,63,48,0.34)"}
          strokeWidth="1.15"
        />
      </svg>

      <div className="relative z-10 flex items-center justify-between px-4 pt-3.5 text-[10px] tracking-[0.2em] uppercase opacity-75">
        <span>VVA Folio Plate</span>
        <span className="border-gold/60 inline-block h-1.5 w-1.5 border" />
      </div>

      <figcaption
        className={`relative z-10 mx-3 mb-3 flex items-center justify-between gap-3 border-t px-2 pt-2.5 font-sans text-[10px] tracking-[0.14em] uppercase ${
          isDark ? "border-white/15 text-white/80" : "border-forest/15 text-forest/80"
        }`}
      >
        <span className="truncate">{label}</span>
        {slot ? (
          <span className="hidden shrink-0 opacity-75 sm:inline">{slot}</span>
        ) : null}
      </figcaption>
    </figure>
  );
}
