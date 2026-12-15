interface DraftNoticeProps {
  area: string;
  children?: React.ReactNode;
  className?: string;
}

export function DraftNotice({ area, children, className = "" }: DraftNoticeProps) {
  return (
    <div
      data-draft="true"
      data-draft-area={area}
      className={`border-forest/25 bg-beige/60 text-forest border px-4 py-3 text-xs tracking-[0.08em] ${className}`}
    >
      <span className="font-medium uppercase">DRAFT: needs VVA approval</span>
      {children ? <span className="mt-1 block normal-case">{children}</span> : null}
    </div>
  );
}
