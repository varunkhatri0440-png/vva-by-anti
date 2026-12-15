import { TransitionLink } from "@/motion/transitions/TransitionLink";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbsProps {
  items: readonly BreadcrumbItem[];
  siteUrl?: string;
  surface?: "light" | "forest";
  className?: string;
}

export function Breadcrumbs({
  items,
  siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://vvainteriors.in",
  surface = "light",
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
      <ol
        className={`flex flex-wrap items-center gap-2 font-sans text-xs tracking-[0.14em] uppercase ${
          surface === "forest" ? "text-white/80" : "text-forest/80"
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.href} className="inline-flex items-center gap-2">
              {idx > 0 ? <span aria-hidden="true">/</span> : null}
              {isLast ? (
                <span
                  aria-current="page"
                  className={
                    surface === "forest"
                      ? "font-medium text-white"
                      : "text-forest font-medium"
                  }
                >
                  {item.label}
                </span>
              ) : (
                <TransitionLink
                  href={item.href}
                  data-cursor="link"
                  className={
                    surface === "forest"
                      ? "transition-colors hover:text-white"
                      : "hover:text-forest transition-colors"
                  }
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
