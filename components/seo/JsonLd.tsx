import { SITE_URL } from "@/lib/site";

type Crumb = { name: string; path: string };

export const breadcrumb = (items: Crumb[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Beranda", path: "/" }, ...items].map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: new URL(c.path, SITE_URL).href,
  })),
});

export const absUrl = (url?: string) => (url ? new URL(url, SITE_URL).href : undefined);

// Escape `<` per Next.js JSON-LD guide to prevent </script> injection from CMS content.
export default function JsonLd({ data }: { data: Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
