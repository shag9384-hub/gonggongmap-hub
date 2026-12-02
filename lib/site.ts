// 실제로 콘텐츠를 서비스하는 호스트는 www 하나다(비-www는 Vercel에서 308로 www에 넘긴다).
// canonical·sitemap·robots가 308 리다이렉트 주소를 가리키지 않도록 표준 URL을 www로 통일한다.
function canonicalOrigin(raw?: string): string {
  const fallback = "https://www.gonggongmap.com";
  const value = (raw || "").trim().replace(/\/$/, "");
  if (!value) return fallback;
  return value.replace(/^https?:\/\/gonggongmap\.com$/i, "https://www.gonggongmap.com");
}

export const SITE = {
  name: "공공맵",
  domain: "gonggongmap.com",
  tagline: "공공데이터로 찾는 생활 지도",
  title: "공공맵 — 공공데이터로 한눈에 찾는 생활 지도",
  description:
    "달빛어린이병원, 무료 공영주차장, 문 연 약국, 전기차 충전소, 등록 캠핑장, 무인민원발급기를 공공데이터로 정리한 생활 정보 허브입니다. 밤에 아이가 아플 때, 주말 나들이에 주차할 곳이 필요할 때, 늦은 밤 약국이나 캠핑장을 찾을 때 바로 쓸 수 있는 지도와 이용 가이드, 데이터 출처를 안내합니다.",
  keywords: [
    "공공맵",
    "공공데이터",
    "생활 정보",
    "달빛어린이병원",
    "야간 소아과",
    "무료 공영주차장",
    "무료 주차",
    "야간 약국",
    "심야 약국",
    "전기차 충전소",
    "급속 충전기",
    "캠핑장",
    "야영장",
    "오토캠핑",
    "무인민원발급기",
    "민원발급기",
    "주민등록등본",
    "가족관계증명서",
    "공공데이터포털",
    "생활 지도",
  ],
  url: canonicalOrigin(process.env.NEXT_PUBLIC_SITE_URL),
  // 구글 애드센스 게시자 ID — 환경변수를 따로 설정하지 않아도 계정 기본값을 쓴다.
  adsenseId: process.env.NEXT_PUBLIC_ADSENSE_ID || "ca-pub-6276301031742679",
  // 광고 단위(AdSlot)는 실제 광고 슬롯 ID를 넣을 때까지 렌더링하지 않는다.
  adsenseUnitClient: process.env.NEXT_PUBLIC_ADSENSE_UNIT_CLIENT || "",
  contactEmail: "shag9384@gmail.com",
  github: "https://github.com/shag9384-hub",
  updated: "2026-12-02",
  established: "2026년 11월",
} as const;

export const SERVICES = {
  dalbit: {
    name: "달빛찾기",
    url: "https://dalbit.gonggongmap.com",
    emoji: "🌙",
    category: "야간·휴일 소아 진료",
  },
  parking: {
    name: "무료주차찾기",
    url: "https://parking.gonggongmap.com",
    emoji: "🅿️",
    category: "무료 공영주차장",
  },
  pharmacy: {
    name: "약국찾기",
    url: "https://pharmacy.gonggongmap.com",
    emoji: "💊",
    category: "심야·공휴일 약국",
  },
  ev: {
    name: "전기차찾기",
    url: "https://ev.gonggongmap.com",
    emoji: "⚡",
    category: "전기차 충전소",
  },
  camping: {
    name: "캠핑찾기",
    url: "https://camping.gonggongmap.com",
    emoji: "🏕️",
    category: "등록 캠핑장·야영장",
  },
  minwon: {
    name: "민원발급기찾기",
    url: "https://minwon.gonggongmap.com",
    emoji: "🪪",
    category: "무인민원발급기",
  },
} as const;

/** 절대 URL */
export function absUrl(path = "/"): string {
  return SITE.url + (path.startsWith("/") ? path : "/" + path);
}

export function contactMailto(subject = "공공맵 문의") {
  return `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(subject)}`;
}
