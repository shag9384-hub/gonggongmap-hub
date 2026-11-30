import type { Metadata } from "next";
import Link from "next/link";
import { SITE, contactMailto } from "@/lib/site";
import { CONTACT_FAQ } from "@/lib/faq";
import { absUrl } from "@/lib/site";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "문의 및 정보 제보",
  description:
    "공공맵에 진료시간·주차장 정보 오류를 알려 주거나, 광고·제휴·기능 제안을 보내는 방법을 안내합니다. 제보 시 필요한 정보와 처리 절차를 정리했습니다.",
  alternates: { canonical: "/contact" },
};

const REPORT_ITEMS = [
  { label: "어디인가요", body: "기관명 또는 주차장 이름과 주소를 적어 주세요. 같은 이름이 여러 곳인 경우가 있어 주소가 꼭 필요합니다." },
  { label: "무엇이 다른가요", body: "진료시간, 운영 요일, 주차 요금, 개방 시간처럼 화면에 표시된 값과 실제가 어떻게 다른지 적어 주세요." },
  { label: "언제 확인했나요", body: "확인하신 날짜를 함께 적어 주세요. 원본 데이터의 반영 시점을 판단하는 데 필요합니다." },
  { label: "무엇을 보여 줄 수 있나요", body: "현장 안내판이나 진료 시간표 사진, 화면 캡처가 있으면 함께 보내 주세요. 확인 시간을 줄일 수 있습니다." },
];

export default function ContactPage() {
  return (
    <div className="wrap py-6 sm:py-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "홈", href: "/" },
            { name: "문의 및 정보 제보", href: "/contact" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: `${SITE.name} 문의 및 정보 제보`,
            url: absUrl("/contact"),
            inLanguage: "ko-KR",
          },
          faqJsonLd(CONTACT_FAQ),
        ]}
      />

      <Breadcrumb items={[{ name: "홈", href: "/" }, { name: "문의 및 정보 제보" }]} />

      <article className="mt-4 max-w-3xl">
        <h1 className="text-[26px] font-extrabold leading-tight tracking-tight text-ink-900 sm:text-[32px]">
          문의 및 정보 제보
        </h1>
        <p className="mt-3 text-[15px] leading-[1.85] text-ink-700">
          정보가 실제와 다르거나, 다뤘으면 하는 생활 정보가 있으면 알려 주세요. 한 사람이 운영하는 사이트라 모든
          제보를 순차적으로 확인하며, 원본 데이터를 확인한 뒤 표시를 고칩니다.
        </p>

        <div className="mt-6 rounded-2xl border border-brand-200 bg-brand-50/60 p-5">
          <p className="text-[13px] font-bold text-brand-800">이메일로 보내기</p>
          <a
            href={contactMailto("공공맵 정보 제보")}
            className="mt-1 block break-all text-[19px] font-extrabold tracking-tight text-brand-900 hover:underline sm:text-[22px]"
          >
            {SITE.contactEmail}
          </a>
          <p className="mt-2 text-[12.5px] leading-relaxed text-ink-600">
            제목에 <strong className="text-ink-800">[제보]</strong> 또는 <strong className="text-ink-800">[문의]</strong>
            를 적어 주시면 분류가 빨라집니다. 메일 앱이 열리지 않으면 위 주소를 복사해 보내 주세요.
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <a href={contactMailto("공공맵 정보 제보")} className="btn btn-primary">
              제보 메일 쓰기
            </a>
            <a href={contactMailto("공공맵 광고·제휴 문의")} className="btn btn-ghost">
              광고·제휴 문의
            </a>
          </div>
        </div>

        <section className="mt-8">
          <h2 className="text-[20px] font-extrabold tracking-tight text-ink-900">정보 오류를 제보할 때</h2>
          <p className="mt-2 text-[14px] leading-[1.85] text-ink-600">
            아래 네 가지만 적어 주시면 확인이 빠릅니다. 진료시간처럼 매일 바뀌는 정보는 확인 날짜가 특히 중요합니다.
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {REPORT_ITEMS.map((item) => (
              <div key={item.label} className="rounded-xl border border-ink-200 bg-white p-4">
                <p className="text-[13.5px] font-extrabold text-ink-900">{item.label}</p>
                <p className="mt-1 text-[13px] leading-[1.75] text-ink-600">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-[20px] font-extrabold tracking-tight text-ink-900">처리 절차</h2>
          <ol className="mt-3 space-y-2">
            {[
              "접수 — 보내 주신 메일을 확인합니다.",
              "원본 확인 — E-Gen, 공공데이터포털 등 원본 데이터에서 해당 항목을 확인합니다.",
              "수정 — 원본과 다른 표시는 바로 고칩니다. 원본 데이터가 잘못된 경우 해당 기관에 수정을 요청하는 방법을 안내합니다.",
              "회신 — 처리 결과를 보내 주신 주소로 알려 드립니다.",
            ].map((step, i) => (
              <li key={step} className="flex gap-3 rounded-xl bg-white p-3.5 ring-1 ring-ink-200">
                <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-brand-100 text-[12px] font-extrabold text-brand-800">
                  {i + 1}
                </span>
                <span className="text-[13.5px] leading-[1.75] text-ink-700">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[12.5px] leading-relaxed text-ink-500">
            사이트는 병원·주차장을 운영하지 않으므로 진료 예약, 주차 요금 환불, 시설 이용 문의는 해당 기관에 직접
            연락하셔야 합니다.
          </p>
        </section>

        <section className="mt-8 rounded-2xl border border-ink-200 bg-white p-5">
          <h2 className="text-[17px] font-extrabold tracking-tight text-ink-900">이런 문의는 받지 않습니다</h2>
          <ul className="mt-2 space-y-1.5 text-[13.5px] leading-[1.8] text-ink-600">
            <li>· 특정 병원·약국·주차장의 노출 순서를 바꿔 달라는 요청 (광고 상품이 아닙니다)</li>
            <li>· 사실과 다른 정보의 게재 요청, 허위 후기 작성</li>
            <li>· 의료 진단·처방·법률 판단을 대신하는 상담</li>
            <li>· 개인정보를 대량으로 수집하거나 제공해 달라는 요청</li>
          </ul>
        </section>

        <section className="mt-8 rounded-2xl bg-red-50 p-5 ring-1 ring-red-200">
          <h2 className="text-[16px] font-extrabold text-red-900">응급 상황이라면</h2>
          <p className="mt-1.5 text-[13.5px] leading-[1.8] text-red-900/80">
            호흡곤란, 경련, 의식 저하, 심한 출혈처럼 위급한 증상이 있으면 문의 메일을 기다리지 말고 즉시 119에
            신고하세요. 사이트의 정보는 경증 진료를 위한 참고 자료입니다.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href="tel:119" className="btn bg-red-600 text-white hover:bg-red-700">
              119 신고
            </a>
            <a href="https://dalbit.gonggongmap.com" className="btn bg-white text-red-800 ring-1 ring-red-200">
              야간 진료 기관 찾기 ↗
            </a>
          </div>
        </section>

        <section className="mt-8">
          <Faq items={CONTACT_FAQ} heading="문의 전에 확인하세요" />
        </section>

        <div className="mt-8 flex flex-col gap-2 sm:flex-row">
          <Link href="/about" className="btn btn-ghost">
            운영 주체·데이터 출처
          </Link>
          <Link href="/privacy" className="btn btn-ghost">
            개인정보처리방침
          </Link>
        </div>
      </article>
    </div>
  );
}
