import type { Metadata } from "next";
import Link from "next/link";
import { absUrl } from "@/lib/site";
import { GUIDES, guidesByCategory } from "@/lib/guides";
import { SERVICES } from "@/lib/services";
import GuideCard from "@/components/GuideCard";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "생활 가이드 — 야간 진료·무료 주차·충전·캠핑·민원 발급",
  description:
    "달빛어린이병원과 응급실을 고르는 기준, 아이 해열제와 등원 중단 기준, 무료 공영주차장 확인법, 야간·공휴일 약국 찾기, 전기차 충전 커넥터와 겨울 대비, 등록 캠핑장 확인과 안전 수칙, 무인민원발급기 서류와 수수료까지 공공데이터로 확인한 생활 가이드 모음입니다.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "생활 가이드 — 야간 진료·무료 주차·충전·캠핑·민원 발급",
    description: "공공데이터를 생활에 쓰는 방법을 주제별로 정리한 공공맵의 가이드 모음입니다.",
    url: absUrl("/guides"),
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "공공맵 생활 가이드" }],
  },
};

export default function GuidesPage() {
  const groups = guidesByCategory();

  return (
    <div className="wrap py-6 sm:py-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "홈", href: "/" },
            { name: "생활 가이드", href: "/guides" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "공공맵 생활 가이드",
            url: absUrl("/guides"),
            inLanguage: "ko-KR",
            hasPart: GUIDES.map((g) => ({
              "@type": "Article",
              headline: g.title,
              url: absUrl(`/guides/${g.slug}`),
              dateModified: g.updated,
              articleSection: g.category,
            })),
          },
        ]}
      />

      <Breadcrumb items={[{ name: "홈", href: "/" }, { name: "생활 가이드" }]} />

      <header className="mt-4 max-w-3xl">
        <h1 className="text-[27px] font-extrabold leading-tight tracking-tight text-ink-900 sm:text-[34px]">
          생활 가이드
        </h1>
        <p className="mt-3 text-[15px] leading-[1.85] text-ink-600 sm:text-[15.5px]">
          지도는 ‘어디’를 알려 주지만, 실제로 움직일 때 필요한 것은 ‘무엇부터 확인할지’입니다. 밤에 아이가 아플 때
          응급실과 야간 외래를 고르는 기준, 무료 주차장을 헛걸음 없이 확인하는 순서, 충전 커넥터와 캠핑 안전,
          민원 서류 발급까지 상황별로 골라 읽도록 주제별로 묶었습니다.
        </p>
        <p className="mt-2 text-[12.5px] text-ink-400">
          전체 {GUIDES.length}편 · {groups.length}개 주제 · 2026년 12월 10일 기준
        </p>
      </header>

      {/* 주제 바로가기 */}
      <nav aria-label="가이드 주제" className="mt-6 flex flex-wrap gap-2">
        {groups.map((group, i) => (
          <a
            key={group.category}
            href={`#cat-${i}`}
            className="rounded-full border border-ink-200 bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-ink-700 hover:border-brand-500 hover:text-brand-800"
          >
            {group.category}
            <span className="ml-1 text-ink-400">{group.guides.length}</span>
          </a>
        ))}
      </nav>

      <div className="mt-8 space-y-10">
        {groups.map((group, i) => (
          <section key={group.category} id={`cat-${i}`} className="scroll-mt-24">
            <div className="flex items-end justify-between gap-3 border-b border-ink-200 pb-2">
              <h2 className="text-[19px] font-extrabold tracking-tight text-ink-900 sm:text-[21px]">
                {group.category}
              </h2>
              <p className="text-[12px] text-ink-400">{group.guides.length}편</p>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {group.guides.map((g) => (
                <GuideCard key={g.slug} guide={g} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-10 rounded-2xl border border-ink-200 bg-white p-5 sm:p-6">
        <h2 className="text-[17px] font-extrabold tracking-tight text-ink-900">가이드는 이렇게 씁니다</h2>
        <ul className="mt-3 space-y-2 text-[13.5px] leading-[1.8] text-ink-600">
          <li>· 공공기관이 공개한 자료와 제도(법령·운영지침)를 근거로 씁니다.</li>
          <li>· 확인되지 않은 경험이나 수치는 넣지 않습니다. 기준일이 있는 정보는 기준일을 적습니다.</li>
          <li>· 의료·법률 판단을 대신하지 않습니다. 응급 상황에서는 119 안내를 먼저 확인하세요.</li>
          <li>· 틀린 내용을 발견하면 문의 페이지로 알려 주세요. 확인 후 고칩니다.</li>
        </ul>
        <Link href="/contact" className="mt-4 inline-block text-[13px] font-bold text-brand-700 hover:underline">
          정보 제보·문의 →
        </Link>
      </section>

      <section className="mt-8 rounded-2xl bg-brand-50 p-5 sm:p-6">
        <h2 className="text-[16px] font-extrabold tracking-tight text-brand-900">가이드에서 바로 서비스로</h2>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-brand-900/80">
          글에서 확인한 기준을 우리 동네 실제 목록으로 대조해 보세요. 여섯 개 지도 모두 공공데이터를 기반으로
          합니다.
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <a
              key={s.slug}
              href={s.href}
              className="rounded-xl border border-brand-200 bg-white px-4 py-3 text-[13px] font-bold text-brand-800 hover:border-brand-500"
            >
              <span aria-hidden="true">{s.emoji}</span> {s.name}
              <span className="mt-0.5 block text-[11.5px] font-medium text-ink-500">{s.subtitle}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
