import Link from "next/link";
import { SITE, contactMailto } from "@/lib/site";
import { LogoMark } from "@/components/Header";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-ink-200 bg-white">
      <div className="wrap py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-8 w-8" />
              <p className="text-[16px] font-extrabold text-ink-900">{SITE.name}</p>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-ink-500">
              공공기관이 공개한 데이터를 생활에서 바로 쓸 수 있는 지도로 정리합니다. 밤에 아이가 아플 때, 주말에
              주차할 곳이 필요할 때 가장 먼저 찾는 곳이 되려고 합니다.
            </p>
          </div>

          <div>
            <p className="text-[13px] font-bold text-ink-900">서비스</p>
            <ul className="mt-2.5 space-y-1.5 text-[13px] text-ink-500">
              <li>
                <a
                  href="https://dalbit.gonggongmap.com"
                  className="hover:text-ink-900"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  🌙 달빛찾기 — 야간·휴일 소아 진료
                </a>
              </li>
              <li>
                <a
                  href="https://parking.gonggongmap.com"
                  className="hover:text-ink-900"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  🅿️ 무료주차찾기 — 무료 공영주차장
                </a>
              </li>
              <li>
                <a
                  href="https://pharmacy.gonggongmap.com"
                  className="hover:text-ink-900"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  💊 약국찾기 — 심야·공휴일 약국
                </a>
              </li>
              <li>
                <a
                  href="https://ev.gonggongmap.com"
                  className="hover:text-ink-900"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ⚡ 전기차찾기 — 전기차 충전소
                </a>
              </li>
              <li>
                <a
                  href="https://camping.gonggongmap.com"
                  className="hover:text-ink-900"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  🏕️ 캠핑찾기 — 등록 캠핑장·야영장
                </a>
              </li>
              <li>
                <a
                  href="https://minwon.gonggongmap.com"
                  className="hover:text-ink-900"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  🪪 민원발급기찾기 — 무인민원발급기
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[13px] font-bold text-ink-900">바로가기</p>
            <ul className="mt-2.5 space-y-1.5 text-[13px] text-ink-500">
              <li>
                <Link href="/guides" className="hover:text-ink-900">
                  생활 가이드
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-ink-900">
                  서비스 소개
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-ink-900">
                  문의 및 정보 제보
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-ink-900">
                  개인정보처리방침
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[13px] font-bold text-ink-900">데이터 출처</p>
            <p className="mt-2.5 text-[13px] leading-relaxed text-ink-500">
              중앙응급의료센터 응급의료포털 E-Gen, 행정안전부·지방자치단체 전국주차장정보표준데이터·전국야영장표준데이터, 한국환경공단
              전국전기차충전소표준데이터, 한국관광공사 고캠핑(공공데이터포털). 공개 자료를 가공해 제공하며 실제 운영과 다를 수 있습니다.
            </p>
            <a href={contactMailto("데이터 오류 제보")} className="mt-2 inline-block text-[12px] font-semibold text-brand-700 hover:underline">
              정보 오류 제보하기
            </a>
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-ink-100/70 p-4 text-[12px] leading-relaxed text-ink-600">
          <strong className="text-ink-800">안내</strong> · 이 사이트는 정보를 제공하는 곳이며 의료기관도, 주차장·약국·
          충전소 운영 주체도 아닙니다. 응급 상황(호흡곤란, 경련, 의식 저하, 심한 출혈 등)에서는 즉시 119에
          신고하세요. 운영 시간과 요금은 기관 사정으로 바뀔 수 있으므로 방문 전 전화 확인을 권장합니다.
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-ink-200 pt-5 text-[12px] text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {SITE.name} · {SITE.domain} · 공공데이터 기반 정보 제공 사이트
          </p>
          <p className="flex flex-wrap gap-x-3 gap-y-1">
            <Link href="/privacy" className="hover:text-ink-900">
              개인정보처리방침
            </Link>
            <Link href="/contact" className="hover:text-ink-900">
              문의
            </Link>
            <a href={contactMailto()} className="hover:text-ink-900">
              {SITE.contactEmail}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
