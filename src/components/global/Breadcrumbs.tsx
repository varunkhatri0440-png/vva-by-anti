import { TransitionLink } from "@/motion/transitions/TransitionLink";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbsProps {
  items: readonly BreadcrumbItem[];
  siteUrl?: string;
  className?: string;
}

export function Breadcrumbs({
  items,
  siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://vvainteriors.in",
  className = "",
}: BreadcrumbsProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      item: `${siteUrl.replace(/\/$/, "")}${item.href}`,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className={`mb-8 ${className}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ol className="text-forest/80 flex flex-wrap items-center gap-2 font-sans text-xs tracking-[0.14em] uppercase">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.href} className="inline-flex items-center gap-2">
              {idx > 0 ? <span aria-hidden="true">/</span> : null}
              {isLast ? (
                <span aria-current="page" className="text-forest font-medium">
                  {item.label}
                </span>
              ) : (
                <TransitionLink
                  href={item.href}
                  data-cursor="link"
                  className="hover:text-forest transition-colors"
                >
                  {item.label}
                </TransitionLink>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
