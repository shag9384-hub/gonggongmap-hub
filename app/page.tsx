import Link from "next/link";
import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { GUIDES } from "@/lib/guides";
import { HOME_FAQ } from "@/lib/faq";
import ServiceCard from "@/components/ServiceCard";
import GuideCard from "@/components/GuideCard";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
  alternates: { canonical: "/" },
};

const SITUATIONS = [
  {
    emoji: "🌡️",
    title: "밤 11시, 아이가 열이 나요",
    body: "지금 문을 연 소아 진료기관을 먼저 찾고, 응급실로 가야 하는 신호인지 확인하세요. 응급 신호가 없다면 야간 외래가 대기와 비용 면에서 낫습니다.",
    links: [
      { label: "달빛찾기에서 찾기", href: "https://dalbit.gonggongmap.com", external: true },
      { label: "응급실 판단 기준", href: "/guides/dalbit-vs-emergency", external: false },
    ],
  },
  {
    emoji: "🚗",
    title: "주말 나들이, 주차비가 부담돼요",
    body: "출발 전에 무료 공영주차장의 개방 시간과 주차면수를 확인하세요. ‘무료’와 ‘24시간’은 다른 표기라서 함께 봐야 합니다.",
    links: [
      { label: "무료주차찾기에서 찾기", href: "https://parking.gonggongmap.com", external: true },
      { label: "헛걸음 줄이는 5단계", href: "/guides/free-parking-checklist", external: false },
    ],
  },
  {
    emoji: "💊",
    title: "밤 11시, 약국부터 닫아요",
    body: "진료를 받고 나서 조제할 곳이 없으면 다음 날까지 기다려야 합니다. 지금 문을 연 약국을 먼저 확인하고, 처방전 조제가 가능한지 전화로 물어보세요.",
    links: [{ label: "약국찾기에서 찾기", href: "https://pharmacy.gonggongmap.com", external: true }],
  },
  {
    emoji: "⚡",
    title: "장거리 출발 전, 충전기가 급해요",
    body: "경로 위 충전소의 급속·완속 구분과 커넥터 타입을 미리 봐 두면 헛걸음을 줄일 수 있습니다. 내 차 커넥터와 맞는지 먼저 확인하세요.",
    links: [{ label: "전기차찾기에서 찾기", href: "https://ev.gonggongmap.com", external: true }],
  },
  {
    emoji: "🏕️",
    title: "주말 캠핑, 등록된 야영장을 찾아요",
    body: "일반·오토캠핑·글램핑·카라반 등 원하는 유형과 반려동물 동반, 전기·온수 여부를 미리 확인하고 출발하세요.",
    links: [{ label: "캠핑찾기에서 찾기", href: "https://camping.gonggongmap.com", external: true }],
  },
  {
    emoji: "🪪",
    title: "주말에 등본을 뽑아야 해요",
    body: "주민센터가 쉬는 주말·공휴일에는 무인민원발급기를 찾으면 됩니다. 24시간 운영 여부와 그 기기에서 가족관계·등기부등본이 나오는지 먼저 확인하세요.",
    links: [{ label: "민원발급기찾기에서 찾기", href: "https://minwon.gonggongmap.com", external: true }],
  },
  {
    emoji: "🏙️",
    title: "이사 온 동네가 낯설어요",
    body: "야간 진료, 무료 주차, 문 연 약국, 공공 와이파이까지. 공공데이터로 확인할 수 있는 동네 생활 정보를 한 번에 정리했습니다.",
    links: [{ label: "생활 정보 6가지", href: "/guides/local-life-info", external: false }],
  },
  {
    emoji: "🧾",
    title: "안내와 실제가 달라요",
    body: "기관·주차장·약국·충전소 이름과 주소, 다른 부분을 알려 주시면 원본 데이터를 확인해 반영합니다. 원본이 틀린 경우 수정 요청 방법도 안내해 드립니다.",
    links: [{ label: "정보 제보하기", href: "/contact", external: false }],
  },
];

const STEPS = [
  {
    no: "01",
    title: "공개된 원본만 받습니다",
    body: "누구나 열람할 수 있는 공개 자료만 씁니다. 출처가 불분명한 목록이나 카페·블로그의 후기성 정보는 쓰지 않습니다.",
  },
  {
    no: "02",
    title: "생활 단위로 다시 정리합니다",
    body: "주소를 시·도와 시·군·구로 나누고, ‘09:00~18:00’ 같은 시간 표기를 요일별로 풀어 씁니다. 원본에 없는 값은 추측해 채우지 않습니다.",
  },
  {
    no: "03",
    title: "기준일과 원본을 함께 밝힙니다",
    body: "정보마다 언제 기준인지 표시하고, 원본 기관의 링크를 함께 둡니다. 이용자가 직접 확인할 수 있어야 신뢰가 생긴다고 봅니다.",
  },
];

const SOURCES = [
  {
    service: "달빛찾기",
    data: "달빛어린이병원 목록·기관별 진료시간",
    org: "중앙응급의료센터 응급의료포털 E-Gen",
    date: "2026.11.28",
    href: "https://dalbit.gonggongmap.com",
  },
  {
    service: "무료주차찾기",
    data: "전국주차장정보표준데이터 (무료 공영주차장 12,402곳)",
    org: "행정안전부·지방자치단체 (공공데이터포털)",
    date: "2026.11.29 수집",
    href: "https://parking.gonggongmap.com",
  },
  {
    service: "약국찾기",
    data: "전국 약국 목록·요일별 영업시간·심야 운영 약국 (24,953곳)",
    org: "중앙응급의료센터 응급의료포털 E-Gen",
    date: "2026.11.30 수집",
    href: "https://pharmacy.gonggongmap.com",
  },
  {
    service: "전기차찾기",
    data: "전국전기차충전소표준데이터 (공용 충전소 33,954곳·충전기 98,481기)",
    org: "한국환경공단·한국전력공사 (공공데이터포털)",
    date: "2026.12.01 수집",
    href: "https://ev.gonggongmap.com",
  },
  {
    service: "캠핑찾기",
    data: "전국 등록 야영장 현황 (등록 캠핑장 4,664곳)",
    org: "한국관광공사 고캠핑·행정안전부 전국야영장표준데이터",
    date: "2026.12.01 수집",
    href: "https://camping.gonggongmap.com",
  },
  {
    service: "민원발급기찾기",
    data: "전국무인민원발급정보표준데이터 (무인민원발급기 5,811곳)",
    org: "행정안전부 (공공데이터포털)",
    date: "2026.12.02 수집",
    href: "https://minwon.gonggongmap.com",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE.name,
            url: SITE.url,
            description: SITE.description,
            inLanguage: "ko-KR",
            publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
          },
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: SITE.name,
            url: SITE.url,
            description: "공공데이터를 생활 지도로 정리하는 정보 사이트",
            email: SITE.contactEmail,
            sameAs: [SITE.github],
          },
          faqJsonLd(HOME_FAQ),
        ]}
      />

      {/* 히어로 */}
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.16]"
          aria-hidden="true"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(209,250,229,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(209,250,229,0.5) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(120% 80% at 70% 0%, #000 25%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(120% 80% at 70% 0%, #000 25%, transparent 75%)",
          }}
        />
        <div className="wrap relative py-12 sm:py-16">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold text-brand-100">
            공공데이터 기반 생활 정보 허브 · {SITE.domain}
          </p>
          <h1 className="mt-4 text-[30px] font-extrabold leading-[1.28] tracking-tight sm:text-[44px]">
            공공데이터로 한눈에 찾는
            <br />
            <span className="text-brand-200">생활 지도, 공공맵</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-white/75 sm:text-[16.5px]">
            아이가 아픈 밤에 문을 연 소아과, 주말 나들이에 주차비 걱정 없는 공영주차장, 밤늦게 문을 연 약국,
            장거리 가기 전 확인하는 전기차 충전소와 등록 캠핑장, 주말에 서류를 뽑을 무인민원발급기까지. 흩어져 있던 공공데이터를 생활에 바로 쓸 수 있는 형태로 정리했습니다.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <a href="https://dalbit.gonggongmap.com" className="btn bg-white text-brand-900 hover:bg-brand-50">
              🌙 달빛찾기 열기
            </a>
            <a
              href="https://parking.gonggongmap.com"
              className="btn border border-white/25 bg-white/5 text-white hover:bg-white/10"
            >
              🅿️ 무료주차찾기 열기
            </a>
            <a
              href="https://pharmacy.gonggongmap.com"
              className="btn border border-white/25 bg-white/5 text-white hover:bg-white/10"
            >
              💊 약국찾기 열기
            </a>
            <a
              href="https://ev.gonggongmap.com"
              className="btn border border-white/25 bg-white/5 text-white hover:bg-white/10"
            >
              ⚡ 전기차찾기 열기
            </a>
            <a
              href="https://camping.gonggongmap.com"
              className="btn border border-white/25 bg-white/5 text-white hover:bg-white/10"
            >
              🏕️ 캠핑찾기 열기
            </a>
            <a
              href="https://minwon.gonggongmap.com"
              className="btn border border-white/25 bg-white/5 text-white hover:bg-white/10"
            >
              🪪 민원발급기찾기 열기
            </a>
          </div>

          <dl className="mt-8 grid max-w-xl grid-cols-3 gap-3 border-t border-white/15 pt-5 text-[13px] text-white/70">
            <div>
              <dt className="text-[11.5px]">운영 중인 서비스</dt>
              <dd className="mt-0.5 text-[19px] font-extrabold text-white">
                6<span className="ml-0.5 text-[12px] font-semibold text-white/70">개</span>
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px]">정리한 기관·시설</dt>
              <dd className="mt-0.5 text-[19px] font-extrabold text-white">
                81,959<span className="ml-0.5 text-[12px] font-semibold text-white/70">곳</span>
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px]">커버 시·도</dt>
              <dd className="mt-0.5 text-[19px] font-extrabold text-white">
                17<span className="ml-0.5 text-[12px] font-semibold text-white/70">개</span>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 서비스 */}
      <section id="services" className="wrap scroll-mt-20 pt-12 sm:pt-16">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-[12.5px] font-bold text-brand-700">SERVICES</p>
            <h2 className="mt-1 text-[23px] font-extrabold tracking-tight text-ink-900 sm:text-[28px]">
              지금 운영 중인 공공생활 지도
            </h2>
            <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-ink-500">
              여섯 서비스 모두 회원가입 없이 쓸 수 있고, 같은 공공데이터 원칙으로 정리했습니다. 원본 데이터가 갱신되면
              다시 수집해 기준일과 함께 반영합니다.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      {/* 상황별 안내 */}
      <section className="mt-14 bg-white py-12 sm:mt-16 sm:py-14">
        <div className="wrap">
          <h2 className="text-[23px] font-extrabold tracking-tight text-ink-900 sm:text-[28px]">
            지금 필요한 생활 정보부터
          </h2>
          <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-ink-500">
            상황을 고르면 바로 쓸 수 있는 서비스와 읽을 거리로 연결합니다. 모두 실제로 가장 많이 들어오는 질문에서
            출발했습니다.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {SITUATIONS.map((s) => (
              <article key={s.title} className="rounded-2xl border border-ink-200 bg-ink-50/60 p-5">
                <p className="text-[22px]" aria-hidden="true">
                  {s.emoji}
                </p>
                <h3 className="mt-1.5 text-[16.5px] font-extrabold tracking-tight text-ink-900">{s.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.8] text-ink-600">{s.body}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                  {s.links.map((l) =>
                    l.external ? (
                      <a
                        key={l.label}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[13px] font-bold text-brand-700 hover:underline"
                      >
                        {l.label} ↗
                      </a>
                    ) : (
                      <Link key={l.label} href={l.href} className="text-[13px] font-bold text-brand-700 hover:underline">
                        {l.label} →
                      </Link>
                    )
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 만드는 방법 */}
      <section className="wrap mt-14 sm:mt-16">
        <h2 className="text-[23px] font-extrabold tracking-tight text-ink-900 sm:text-[28px]">
          공공맵이 정보를 만드는 방법
        </h2>
        <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-ink-500">
          숫자만 옮겨 적으면 쓸모가 없습니다. 원본을 받아 생활 단위로 다시 정리하고, 언제 기준인지 밝히는 세
          단계를 거칩니다.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.no} className="rounded-2xl border border-ink-200 bg-white p-5">
              <p className="text-[12px] font-extrabold tracking-widest text-brand-600">{step.no}</p>
              <h3 className="mt-2 text-[15.5px] font-extrabold tracking-tight text-ink-900">{step.title}</h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.8] text-ink-600">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 데이터 출처 */}
      <section className="wrap mt-12">
        <div className="rounded-2xl border border-ink-200 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[18px] font-extrabold tracking-tight text-ink-900">데이터 출처와 기준일</h2>
            <Link href="/guides/public-data-guide" className="text-[12.5px] font-bold text-brand-700 hover:underline">
              데이터 활용 방식 자세히 →
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {SOURCES.map((s) => (
              <div key={s.service} className="rounded-xl bg-ink-50 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="chip bg-white text-ink-800">{s.service}</span>
                  <span className="text-[11.5px] font-semibold text-ink-500">기준 {s.date}</span>
                </div>
                <p className="mt-2 text-[14px] font-bold leading-snug text-ink-900">{s.data}</p>
                <p className="mt-0.5 text-[12.5px] text-ink-500">{s.org}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-[12.5px] leading-relaxed text-ink-500">
            공공데이터는 지자체·기관이 등록한 시점의 값입니다. 그 뒤에 바뀐 운영 시간이나 요금은 원본에 아직
            반영되지 않았을 수 있으므로, 방문 전 전화 확인을 권장합니다. 오류를 발견하면{" "}
            <Link href="/contact" className="font-semibold text-brand-700 hover:underline">
              문의 페이지
            </Link>
            로 알려 주세요.
          </p>
        </div>
      </section>

      {/* 가이드 */}
      <section className="mt-14 bg-white py-12 sm:mt-16">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-[12.5px] font-bold text-brand-700">GUIDES</p>
              <h2 className="mt-1 text-[23px] font-extrabold tracking-tight text-ink-900 sm:text-[28px]">
                읽어 두면 덜 헤매는 생활 가이드
              </h2>
            </div>
            <Link href="/guides" className="text-[13px] font-bold text-brand-700 hover:underline">
              전체 가이드 보기 →
            </Link>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GUIDES.slice(0, 3).map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </div>
      </section>

      {/* 운영 원칙 */}
      <section className="wrap mt-14 sm:mt-16">
        <h2 className="text-[23px] font-extrabold tracking-tight text-ink-900 sm:text-[28px]">운영 원칙</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-ink-200 bg-white p-5">
            <h3 className="text-[15px] font-extrabold text-ink-900">공개된 데이터만</h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.8] text-ink-600">
              출처가 확인되지 않은 정보, 후기 형식의 주관적 평가는 넣지 않습니다. 모든 수치는 원본 기관 자료에서
              출발합니다.
            </p>
          </div>
          <div className="rounded-2xl border border-ink-200 bg-white p-5">
            <h3 className="text-[15px] font-extrabold text-ink-900">광고와 콘텐츠 분리</h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.8] text-ink-600">
              운영 비용은 페이지 광고로 충당하지만, 광고주가 목록의 순서나 내용에 영향을 주지 않습니다. 광고임을
              항상 표시합니다.
            </p>
          </div>
          <div className="rounded-2xl border border-ink-200 bg-white p-5">
            <h3 className="text-[15px] font-extrabold text-ink-900">틀린 것은 고칩니다</h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.8] text-ink-600">
              제보가 들어오면 원본을 확인하고 표시를 수정합니다. 원본이 잘못된 경우에는 해당 기관에 수정을
              요청하는 절차를 안내합니다.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="wrap mt-14 sm:mt-16">
        <Faq items={HOME_FAQ} />
      </section>

      {/* 마무리 */}
      <section className="wrap mt-12">
        <div className="rounded-2xl bg-gradient-to-br from-brand-900 to-brand-800 px-5 py-8 text-white sm:px-8">
          <h2 className="text-[21px] font-extrabold tracking-tight sm:text-[25px]">
            밤이든 주말이든, 확인할 곳은 하나로
          </h2>
          <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-white/75">
            달빛찾기·무료주차찾기·약국찾기·전기차찾기·캠핑찾기·민원발급기찾기는 같은 공공맵 아래에서 같은 원칙으로
            운영됩니다. 필요한
            서비스를 고르고, 방문 전에 전화 한 통만 더하면 대부분의 헛걸음을 줄일 수 있습니다.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href="https://dalbit.gonggongmap.com" className="btn bg-white text-brand-900 hover:bg-brand-50">
              🌙 야간·휴일 소아 진료 찾기
            </a>
            <a
              href="https://parking.gonggongmap.com"
              className="btn border border-white/25 bg-white/5 text-white hover:bg-white/10"
            >
              🅿️ 무료 공영주차장 찾기
            </a>
            <a
              href="https://pharmacy.gonggongmap.com"
              className="btn border border-white/25 bg-white/5 text-white hover:bg-white/10"
            >
              💊 지금 문 연 약국 찾기
            </a>
            <a
              href="https://ev.gonggongmap.com"
              className="btn border border-white/25 bg-white/5 text-white hover:bg-white/10"
            >
              ⚡ 가까운 충전소 찾기
            </a>
            <a
              href="https://camping.gonggongmap.com"
              className="btn border border-white/25 bg-white/5 text-white hover:bg-white/10"
            >
              🏕️ 등록 캠핑장 찾기
            </a>
            <a
              href="https://minwon.gonggongmap.com"
              className="btn border border-white/25 bg-white/5 text-white hover:bg-white/10"
            >
              🪪 무인민원발급기 찾기
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
