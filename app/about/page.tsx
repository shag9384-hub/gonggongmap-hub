import type { Metadata } from "next";
import Link from "next/link";
import { SITE, absUrl, contactMailto } from "@/lib/site";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "서비스 소개 — 공공데이터를 생활 지도로 만드는 공공맵",
  description:
    "공공맵은 중앙응급의료센터 E-Gen과 공공데이터포털의 공개 자료를 정리해 달빛찾기·무료주차찾기·약국찾기·전기차찾기로 제공하는 정보 사이트입니다. 운영 주체, 데이터 출처, 편집 원칙, 수익 구조를 안내합니다.",
  alternates: { canonical: "/about" },
};

const PRINCIPLES = [
  {
    title: "원본이 있는 정보만",
    body: "법령·운영지침·공개 데이터처럼 출처를 밝힐 수 있는 정보만 씁니다. 개인 경험이나 카페 글처럼 검증할 수 없는 내용은 근거로 쓰지 않습니다.",
  },
  {
    title: "원본을 그대로 옮기지 않기",
    body: "목록을 복사하면 쓸모가 없습니다. 주소를 행정구역으로 나누고, 시간 표기를 요일별로 풀고, 조건(무료 시간·개방 요일)을 함께 적어 실제로 판단할 수 있게 만듭니다.",
  },
  {
    title: "기준일을 숨기지 않기",
    body: "정보마다 수집일과 원본 기준일을 표시합니다. 오래된 정보일수록 그 사실이 먼저 보여야 이용자가 전화 한 통으로 확인할 수 있습니다.",
  },
  {
    title: "틀린 것은 고치기",
    body: "제보가 들어오면 원본을 확인합니다. 원본 데이터 자체가 잘못된 경우에는 해당 기관에 수정을 요청하는 방법을 안내하고, 처리 결과를 제보자에게 회신합니다.",
  },
];

export default function AboutPage() {
  return (
    <div className="wrap py-6 sm:py-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "홈", href: "/" },
            { name: "서비스 소개", href: "/about" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: `${SITE.name} 서비스 소개`,
            url: absUrl("/about"),
            inLanguage: "ko-KR",
            mainEntity: {
              "@type": "Organization",
              name: SITE.name,
              url: SITE.url,
              email: SITE.contactEmail,
              description: "공공데이터를 생활 지도로 정리하는 정보 사이트",
              foundingDate: "2026-11",
            },
          },
        ]}
      />

      <Breadcrumb items={[{ name: "홈", href: "/" }, { name: "서비스 소개" }]} />

      <article className="mt-4 max-w-3xl">
        <h1 className="text-[26px] font-extrabold leading-tight tracking-tight text-ink-900 sm:text-[34px]">
          공공데이터를 생활의 언어로 바꾸는 곳
        </h1>
        <p className="mt-3 text-[15.5px] leading-[1.85] text-ink-700">
          {SITE.name}({SITE.domain})은 공공기관이 이미 공개한 데이터를, 실제로 움직여야 하는 순간에 쓸 수 있는
          형태로 정리하는 정보 사이트입니다. 밤에 아이가 아플 때 필요한 것은 검색 결과 20개가 아니라 지금 갈 수 있는
          한 곳이고, 주말 나들이에 필요한 것은 주차장 목록이 아니라 오늘 열려 있는 주차장입니다.
        </p>

        <section className="mt-8">
          <h2 className="text-[20px] font-extrabold tracking-tight text-ink-900">운영하는 서비스</h2>
          <div className="mt-3 space-y-3">
            <div className="rounded-2xl border border-ink-200 bg-white p-4">
              <p className="text-[15px] font-extrabold text-ink-900">🌙 달빛찾기 — 야간·휴일 소아 진료</p>
              <p className="mt-1 text-[13.5px] leading-[1.8] text-ink-600">
                전국 달빛어린이병원 175곳(2026년 11월 28일 기준)의 위치와 요일별 진료시간, 전화번호를 시·도와
                시·군·구별로 정리했습니다. 지금 진료 중인 곳을 먼저 보여 주고, 지도 길찾기로 바로 연결합니다.
              </p>
              <a
                href="https://dalbit.gonggongmap.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-[12.5px] font-bold text-brand-700 hover:underline"
              >
                dalbit.gonggongmap.com ↗
              </a>
            </div>
            <div className="rounded-2xl border border-ink-200 bg-white p-4">
              <p className="text-[15px] font-extrabold text-ink-900">🅿️ 무료주차찾기 — 무료 공영주차장</p>
              <p className="mt-1 text-[13.5px] leading-[1.8] text-ink-600">
                전국 무료 공영주차장 12,402곳(2026년 11월 29일 수집)을 개방 시간·주차면수·전화번호와 함께
                보여 줍니다. 24시간 개방, 야간 개방, 주말 개방 조건으로 걸러서 볼 수 있습니다.
              </p>
              <a
                href="https://parking.gonggongmap.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-[12.5px] font-bold text-brand-700 hover:underline"
              >
                parking.gonggongmap.com ↗
              </a>
            </div>
            <div className="rounded-2xl border border-ink-200 bg-white p-4">
              <p className="text-[15px] font-extrabold text-ink-900">💊 약국찾기 — 심야·공휴일 약국</p>
              <p className="mt-1 text-[13.5px] leading-[1.8] text-ink-600">
                전국 약국 24,953곳(2026년 11월 30일 수집)을 요일별 영업시간과 함께 정리했습니다. 밤 10시 이후까지
                여는 심야약국 836곳, 일요일 운영 5,804곳, 공휴일 운영 6,759곳을 따로 골라 볼 수 있습니다.
              </p>
              <a
                href="https://pharmacy.gonggongmap.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-[12.5px] font-bold text-brand-700 hover:underline"
              >
                pharmacy.gonggongmap.com ↗
              </a>
            </div>
            <div className="rounded-2xl border border-ink-200 bg-white p-4">
              <p className="text-[15px] font-extrabold text-ink-900">⚡ 전기차찾기 — 전기차 충전소</p>
              <p className="mt-1 text-[13.5px] leading-[1.8] text-ink-600">
                전국 공용 충전소 33,954곳과 충전기 98,481기(2026년 12월 1일 수집)를 급속·완속, 충전기 출력,
                커넥터 타입, 운영기관별로 보여 줍니다. 급속 충전기 17,503기, 100kW 이상 초급속 6,005기를 따로
                볼 수 있습니다.
              </p>
              <a
                href="https://ev.gonggongmap.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-[12.5px] font-bold text-brand-700 hover:underline"
              >
                ev.gonggongmap.com ↗
              </a>
            </div>
            <div className="rounded-2xl border border-ink-200 bg-white p-4">
              <p className="text-[15px] font-extrabold text-ink-900">🏕️ 캠핑찾기 — 등록 캠핑장·야영장</p>
              <p className="mt-1 text-[13.5px] leading-[1.8] text-ink-600">
                전국 등록 캠핑장 4,664곳(2026년 12월 1일 수집)을 일반야영장·자동차야영장·글램핑·카라반 유형과
                반려동물 동반, 전기·온수 여부까지 시·도와 시·군·구별로 정리했습니다.
              </p>
              <a
                href="https://camping.gonggongmap.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-[12.5px] font-bold text-brand-700 hover:underline"
              >
                camping.gonggongmap.com ↗
              </a>
            </div>
            <div className="rounded-2xl border border-ink-200 bg-white p-4">
              <p className="text-[15px] font-extrabold text-ink-900">🪪 민원발급기찾기 — 무인민원발급기</p>
              <p className="mt-1 text-[13.5px] leading-[1.8] text-ink-600">
                전국 무인민원발급기 5,811곳(2026년 12월 2일 수집)의 위치와 운영시간을 시·도와 시·군·구별로
                정리했습니다. 24시간 운영 2,091곳, 주말·공휴일 운영 3,915곳을 따로 골라 볼 수 있고, 기기별
                가족관계증명서·등기사항증명서 발급 가능 여부와 지금 이용 가능 여부를 표시합니다.
              </p>
              <a
                href="https://minwon.gonggongmap.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-[12.5px] font-bold text-brand-700 hover:underline"
              >
                minwon.gonggongmap.com ↗
              </a>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-[20px] font-extrabold tracking-tight text-ink-900">데이터 출처</h2>
          <div className="mt-3 overflow-hidden rounded-2xl border border-ink-200 bg-white">
            <dl className="divide-y divide-ink-200 text-[13.5px]">
              <div className="p-4">
                <dt className="font-bold text-ink-900">달빛찾기</dt>
                <dd className="mt-0.5 leading-relaxed text-ink-600">
                  중앙응급의료센터 응급의료포털 E-Gen의 달빛어린이병원 목록·기관별 진료시간. 근거 제도는 「응급의료에
                  관한 법률」 제34조의2와 보건복지부의 연도별 운영지침입니다.
                </dd>
              </div>
              <div className="p-4">
                <dt className="font-bold text-ink-900">무료주차찾기</dt>
                <dd className="mt-0.5 leading-relaxed text-ink-600">
                  행정안전부·지방자치단체가 제공하는 전국주차장정보표준데이터(공공데이터포털). 원본에서 무료로
                  운영되는 공영주차장을 추출하고 개방 시간·주차면수를 정리했습니다.
                </dd>
              </div>
              <div className="p-4">
                <dt className="font-bold text-ink-900">약국찾기</dt>
                <dd className="mt-0.5 leading-relaxed text-ink-600">
                  중앙응급의료센터 응급의료포털 E-Gen의 약국 찾기 목록과 요일별 영업시간, 심야 운영 약국 안내.
                  원본의 시간 표기를 요일별로 풀어 현재 시각 기준 영업 여부를 계산해 보여 줍니다.
                </dd>
              </div>
              <div className="p-4">
                <dt className="font-bold text-ink-900">전기차찾기</dt>
                <dd className="mt-0.5 leading-relaxed text-ink-600">
                  한국환경공단의 전국전기차충전소표준데이터와 한국전력공사의 충전소 현황(공공데이터포털). 급속·완속과
                  충전기 출력, 커넥터 타입, 운영기관을 정리했습니다.
                </dd>
              </div>
              <div className="p-4">
                <dt className="font-bold text-ink-900">이용 조건</dt>
                <dd className="mt-0.5 leading-relaxed text-ink-600">
                  공개 데이터는 출처를 표시하면 이용할 수 있습니다. 각 페이지 하단과{" "}
                  <Link href="/guides/public-data-guide" className="font-semibold text-brand-700 hover:underline">
                    데이터 안내 글
                  </Link>
                  에 원본 기관과 기준일을 표시합니다.
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-[20px] font-extrabold tracking-tight text-ink-900">정보를 정리하는 원칙</h2>
          <ul className="mt-3 space-y-3">
            {PRINCIPLES.map((p) => (
              <li key={p.title} className="rounded-xl bg-white p-4 ring-1 ring-ink-200">
                <p className="text-[14.5px] font-extrabold text-ink-900">{p.title}</p>
                <p className="mt-1 text-[13.5px] leading-[1.8] text-ink-600">{p.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-[20px] font-extrabold tracking-tight text-ink-900">운영 주체와 비용</h2>
          <p className="mt-3 text-[15px] leading-[1.85] text-ink-700">
            {SITE.name}은 2026년 11월에 시작한 1인 운영 정보 사이트입니다. 기업이나 기관이 운영하는 공식 포털이
            아니며, 각 병원·주차장·약국·충전소와 제휴 관계가 없습니다. 서버와 도메인 비용은 페이지에 표시되는 구글
            애드센스 광고 수익으로 충당합니다.
          </p>
          <ul className="mt-3 space-y-1.5 text-[14px] leading-[1.8] text-ink-600">
            <li>· 광고주가 목록의 순서나 내용, 노출 여부에 영향을 주지 않습니다.</li>
            <li>· 정보를 유료로 판매하지 않습니다. 회원가입이나 결제를 요구하지 않습니다.</li>
            <li>· 광고와 콘텐츠가 구분되도록 광고 영역을 표시합니다.</li>
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-[20px] font-extrabold tracking-tight text-ink-900">이용자와의 약속</h2>
          <p className="mt-3 text-[15px] leading-[1.85] text-ink-700">
            이 사이트는 의료기관도, 주차장·약국·충전소 운영 주체도 아닙니다. 따라서 진료나 주차, 조제, 충전을 보장하지
            않으며, 응급 상황에서는 사이트를 보는 대신 즉시 119에 신고하셔야 합니다. 정보가 실제와 다르면{" "}
            <Link href="/contact" className="font-semibold text-brand-700 hover:underline">
              문의 페이지
            </Link>
            로 알려 주세요. 원본을 확인한 뒤 표시를 고치고, 필요한 경우 원본 기관에 수정을 요청합니다.
          </p>
        </section>

        <section className="mt-8 rounded-2xl bg-ink-100/70 p-5">
          <h2 className="text-[17px] font-extrabold tracking-tight text-ink-900">연락처</h2>
          <p className="mt-2 text-[13.5px] leading-relaxed text-ink-600">
            문의·제보·광고 제휴: <strong className="text-ink-800">{SITE.contactEmail}</strong>
            <br />
            운영 시작: {SITE.established} · 최근 정보 갱신: {SITE.updated.replace(/-/g, ".")}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href={contactMailto("공공맵 문의")} className="btn btn-primary">
              이메일 보내기
            </a>
            <Link href="/contact" className="btn btn-ghost">
              문의 안내 보기
            </Link>
          </div>
        </section>
      </article>
    </div>
  );
}
