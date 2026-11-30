import Link from "next/link";
import { absUrl } from "@/lib/site";

export type Crumb = { name: string; href?: string };

export function breadcrumbJsonLd(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(item.href ? { item: absUrl(item.href) } : {}),
    })),
  };
}

export default function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="현재 위치" className="text-[12.5px] text-ink-500">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-1">
            {i > 0 && <span aria-hidden="true">›</span>}
            {item.href ? (
              <Link href={item.href} className="hover:text-ink-900">
                {item.name}
              </Link>
            ) : (
              <span className="font-semibold text-ink-700">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
