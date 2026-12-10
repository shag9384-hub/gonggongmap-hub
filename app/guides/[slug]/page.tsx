import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, guideBySlug, type Block } from "@/lib/guides";
import { SERVICES } from "@/lib/services";
import { SITE, absUrl } from "@/lib/site";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug.get(slug);
  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.summary,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.summary,
      url: absUrl(`/guides/${guide.slug}`),
      siteName: SITE.name,
      locale: "ko_KR",
      modifiedTime: `${guide.updated}T09:00:00+09:00`,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: guide.title }],
    },
  };
}

/** h2 블록에 목차용 id를 붙입니다. */
function slugOfHeading(index: number) {
  return `s${index}`;
}

function BlockView({ block, h2Id }: { block: Block; h2Id?: string }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={h2Id} className="scroll-mt-24">
          {block.text}
        </h2>
      );
    case "h3":
      return <h3>{block.text}</h3>;
    case "p":
      return <p>{block.text}</p>;
    case "ul":
      return (
        <ul>
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      );
    case "table":
      return (
        <>
          {/* 모바일: 행을 카드로 펼쳐 시간·요금 같은 짧은 값이 잘리지 않게 합니다 */}
          <div className="mt-4 space-y-2 sm:hidden">
            {block.rows.map((row, ri) => (
              <div key={ri} className="rounded-xl border border-ink-200 bg-white p-3.5">
                <p className="text-[13.5px] font-extrabold text-ink-900">{row[0]}</p>
                <dl className="mt-2 space-y-1">
                  {row.slice(1).map((cell, ci) => (
                    <div key={ci} className="flex gap-2 text-[13px] leading-[1.7]">
                      <dt className="w-[84px] flex-none text-ink-500">{block.head[ci + 1]}</dt>
                      <dd className="flex-1 font-medium text-ink-700">{cell}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          <div className="mt-4 hidden rounded-xl border border-ink-200 sm:block">
            <table>
              <thead>
                <tr>
                  {block.head.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td key={ci} className={ci === 0 ? "font-semibold text-ink-800" : undefined}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      );
    case "note":
      return (
        <aside className="mt-5 rounded-xl border-l-4 border-brand-500 bg-brand-50/70 px-4 py-3.5">
          {block.title && <p className="text-[13.5px] font-extrabold text-brand-900">{block.title}</p>}
          <p className="mt-1 text-[13.5px] leading-[1.8] text-ink-700">{block.text}</p>
        </aside>
      );
    case "checklist":
      return (
        <ul className="mt-4 space-y-1.5">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-2 rounded-lg bg-white px-3 py-2 text-[14px] text-ink-700 ring-1 ring-ink-200">
              <span
                className="mt-[3px] flex h-4 w-4 flex-none items-center justify-center rounded border border-brand-500 text-[10px] text-brand-700"
                aria-hidden="true"
              >
                ✓
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    default:
      return null;
  }
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const guide = guideBySlug.get(slug);
  if (!guide) notFound();

  const headings = guide.blocks
    .map((b, i) => ({ b, i }))
    .filter((x): x is { b: Extract<Block, { type: "h2" }>; i: number } => x.b.type === "h2")
    .map((x) => ({ id: slugOfHeading(x.i), text: x.b.text }));

  // 같은 주제의 글을 먼저 보여 주고, 모자라면 다른 주제로 채웁니다.
  const sameCategory = GUIDES.filter((g) => g.slug !== guide.slug && g.category === guide.category);
  const others = [
    ...sameCategory,
    ...GUIDES.filter((g) => g.slug !== guide.slug && g.category !== guide.category),
  ].slice(0, 3);
  const relatedService = guide.service ? SERVICES.find((s) => s.slug === guide.service) : undefined;

  return (
    <article className="wrap py-6 sm:py-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "홈", href: "/" },
            { name: "생활 가이드", href: "/guides" },
            { name: guide.title, href: `/guides/${guide.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: guide.title,
            description: guide.summary,
            url: absUrl(`/guides/${guide.slug}`),
            dateModified: `${guide.updated}T09:00:00+09:00`,
            datePublished: `${guide.updated}T09:00:00+09:00`,
            inLanguage: "ko-KR",
            articleSection: guide.category,
            author: { "@type": "Organization", name: SITE.name, url: SITE.url },
            publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
            mainEntityOfPage: { "@type": "WebPage", "@id": absUrl(`/guides/${guide.slug}`) },
          },
        ]}
      />

      <Breadcrumb
        items={[{ name: "홈", href: "/" }, { name: "생활 가이드", href: "/guides" }, { name: guide.category }]}
      />

      <div className="mt-4 grid gap-10 lg:grid-cols-[minmax(0,1fr)_248px]">
        <div className="min-w-0">
          <header className="max-w-3xl">
            <p className="flex flex-wrap items-center gap-2 text-[12.5px] font-semibold text-brand-700">
              <span aria-hidden="true">{guide.emoji}</span>
              <span>{guide.category}</span>
              <span className="text-ink-300" aria-hidden="true">
                ·
              </span>
              <span className="text-ink-400">{guide.updated.replace(/-/g, ".")} 기준</span>
              <span className="text-ink-300" aria-hidden="true">
                ·
              </span>
              <span className="text-ink-400">약 {guide.readMinutes}분</span>
            </p>
            <h1 className="mt-2 text-[26px] font-extrabold leading-[1.32] tracking-tight text-ink-900 sm:text-[34px]">
              {guide.title}
            </h1>
            <p className="mt-3 text-[14.5px] leading-[1.85] text-ink-600">{guide.intro}</p>
          </header>

          <section className="mt-6 rounded-2xl border border-brand-200 bg-brand-50/60 p-5">
            <h2 className="text-[14px] font-extrabold text-brand-900">세 줄 요약</h2>
            <ul className="mt-2 space-y-1.5 text-[13.5px] leading-[1.75] text-ink-700">
              {guide.takeaways.map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="mt-[7px] h-1.5 w-1.5 flex-none rounded-full bg-brand-600" aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 모바일 목차 */}
          {headings.length > 0 && (
            <nav aria-label="이 글의 목차" className="mt-6 rounded-xl border border-ink-200 bg-white p-4 lg:hidden">
              <p className="text-[12.5px] font-extrabold text-ink-800">목차</p>
              <ol className="mt-1.5 space-y-1 text-[13px] text-ink-600">
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="hover:text-brand-700">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="prose-ko mt-2 max-w-3xl">
            {guide.blocks.map((block, i) => (
              <BlockView key={i} block={block} h2Id={block.type === "h2" ? slugOfHeading(i) : undefined} />
            ))}
          </div>

          {relatedService && (
            <a
              href={relatedService.href}
              className="mt-8 block rounded-2xl border border-brand-300 bg-brand-50 px-5 py-4 hover:border-brand-500"
            >
              <p className="text-[12px] font-bold text-brand-700">관련 공공맵 서비스</p>
              <p className="mt-1 text-[15.5px] font-extrabold text-brand-900">
                <span aria-hidden="true">{relatedService.emoji}</span> {relatedService.name} — {relatedService.subtitle}
              </p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-brand-900/80">
                이 글에서 확인한 기준을 우리 동네 실제 목록과 대조해 보세요. {relatedService.dataNote}
              </p>
              <span className="mt-2 inline-block text-[12.5px] font-bold text-brand-700">
                {relatedService.name} 열기 →
              </span>
            </a>
          )}

          <aside className="mt-8 rounded-xl bg-ink-100/70 p-4 text-[12.5px] leading-relaxed text-ink-600">
            <strong className="text-ink-800">안내</strong> · 이 글은 공개된 자료와 제도를 정리한 정보이며, 의료
            진단이나 법률 판단을 대신하지 않습니다. 응급 상황에서는 즉시 119에 신고하세요. 글의 기준일은{" "}
            {guide.updated.replace(/-/g, ".")}입니다.
          </aside>

          <div className="mt-8 flex flex-col gap-2 sm:flex-row">
            <Link href="/guides" className="btn btn-ghost">
              ← 가이드 목록으로
            </Link>
            <Link href="/contact" className="btn btn-primary">
              정보 오류 제보하기
            </Link>
          </div>
        </div>

        {/* 데스크톱 사이드바 */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-4">
            <nav aria-label="이 글의 목차" className="rounded-xl border border-ink-200 bg-white p-4">
              <p className="text-[12.5px] font-extrabold text-ink-800">목차</p>
              <ol className="mt-2 space-y-1 text-[12.5px] leading-relaxed text-ink-500">
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="hover:text-brand-700">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="rounded-xl border border-ink-200 bg-white p-4">
              <p className="text-[12.5px] font-extrabold text-ink-800">바로 찾아보기</p>
              <div className="mt-2 space-y-1.5 text-[12.5px]">
                {SERVICES.map((s) => (
                  <a key={s.slug} href={s.href} className="block font-semibold text-brand-700 hover:underline">
                    {s.emoji} {s.name} — {s.subtitle}
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-brand-50 p-4">
              <p className="text-[12.5px] font-extrabold text-brand-900">다른 가이드</p>
              <ul className="mt-2 space-y-2 text-[12.5px] leading-relaxed text-ink-600">
                {others.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/guides/${g.slug}`} className="hover:text-brand-800">
                      {g.emoji} {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-12 border-t border-ink-200 pt-8">
        <h2 className="text-[18px] font-extrabold tracking-tight text-ink-900">함께 읽으면 좋은 글</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="rounded-2xl border border-ink-200 bg-white p-4 hover:border-brand-500"
            >
              <p className="text-[12px] font-semibold text-brand-700">{g.category}</p>
              <p className="mt-1 text-[14.5px] font-bold leading-snug text-ink-900">{g.title}</p>
              <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-ink-500">{g.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
