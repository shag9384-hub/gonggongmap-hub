import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { SITE } from "@/lib/site";
import { GUIDES } from "@/lib/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const lastModified = new Date(`${SITE.updated}T09:00:00+09:00`);
  // 가이드 목록은 가장 최근에 쓴 가이드를 기준으로 갱신일을 표시합니다.
  const latestGuide = GUIDES.map((g) => g.updated).sort().at(-1) ?? SITE.updated;
  const guidesModified = new Date(`${latestGuide}T09:00:00+09:00`);

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/guides`, lastModified: guidesModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/about`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/contact`, lastModified, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];

  const guidePages: MetadataRoute.Sitemap = GUIDES.map((g) => ({
    url: `${base}/guides/${g.slug}`,
    lastModified: new Date(`${g.updated}T09:00:00+09:00`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...guidePages];
}
