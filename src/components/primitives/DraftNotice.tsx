interface DraftNoticeProps {
  area: string;
  children?: React.ReactNode;
  className?: string;
}

export function DraftNotice({ area, children, className = "" }: DraftNoticeProps) {
  return (
    <aside
      data-draft="true"
      data-draft-area={area}
      className={`border-forest/18 text-forest/80 border-l-gold inline-flex flex-wrap items-baseline gap-x-2.5 gap-y-1 border-l-2 bg-transparent py-0.5 pl-3 text-[11px] leading-snug tracking-[0.06em] ${className}`}
    >
      <span className="text-forest/85 font-sans text-[10px] font-medium tracking-[0.16em] uppercase">
        DRAFT: needs VVA approval
      </span>
      {children ? <span className="opacity-85">{children}</span> : null}
    </aside>
  );
}
