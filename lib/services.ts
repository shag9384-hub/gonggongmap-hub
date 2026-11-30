export type ServiceStat = { label: string; value: string };

export type Service = {
  slug: "dalbit" | "parking" | "next";
  emoji: string;
  name: string;
  subtitle: string;
  url: string | null;
  href: string;
  description: string;
  stats: ServiceStat[];
  bullets: string[];
  dataNote: string;
  updated: string;
  status: "live" | "soon";
  accent: "moon" | "parking" | "soon";
};

export const SERVICES: Service[] = [
  {
    slug: "dalbit",
    emoji: "🌙",
    name: "달빛찾기",
    subtitle: "전국 달빛어린이병원 · 야간/휴일 소아 진료",
    url: "https://dalbit.gonggongmap.com",
    href: "https://dalbit.gonggongmap.com",
    description:
      "아이가 갑자기 아픈 밤과 주말, 지금 문을 연 소아 진료기관을 찾습니다. 전국 달빛어린이병원 175곳의 위치와 요일별 진료시간, 전화번호를 시·도와 시·군·구별로 정리했습니다.",
    stats: [
      { label: "등록 기관", value: "175곳" },
      { label: "시·도", value: "16개" },
      { label: "시·군·구", value: "128개" },
    ],
    bullets: [
      "현재 시각 기준 진료 중 여부 표시",
      "요일별 진료시간과 접수 마감 확인",
      "지도 길찾기·전화 바로 연결",
    ],
    dataNote: "중앙응급의료센터 응급의료포털 E-Gen 공개 자료 · 2026.11.28 기준",
    updated: "2026-11-28",
    status: "live",
    accent: "moon",
  },
  {
    slug: "parking",
    emoji: "🅿️",
    name: "무료주차찾기",
    subtitle: "전국 무료 공영주차장 · 24시간/주말 개방",
    url: "https://parking.gonggongmap.com",
    href: "https://parking.gonggongmap.com",
    description:
      "주말 나들이나 장보기 전에 무료로 세울 곳을 먼저 확인하세요. 전국 무료 공영주차장 12,402곳을 개방 시간·주차면수·전화번호와 함께 시·도와 시·군·구별로 보여 드립니다.",
    stats: [
      { label: "무료 주차장", value: "12,402곳" },
      { label: "24시간 개방", value: "11,555곳" },
      { label: "주차면", value: "55만 면" },
    ],
    bullets: [
      "24시간·야간·주말 개방 여부로 골라 보기",
      "주차면수와 진입로, 전화번호 확인",
      "동 단위까지 좁혀서 찾기",
    ],
    dataNote: "행정안전부·지자체 전국주차장정보표준데이터(공공데이터포털) · 2026.11.29 수집",
    updated: "2026-11-29",
    status: "live",
    accent: "parking",
  },
  {
    slug: "next",
    emoji: "🔜",
    name: "3호 공공생활 지도",
    subtitle: "다음 주제를 고르는 중입니다",
    url: null,
    href: "/contact",
    description:
      "공공데이터로 풀 수 있는 생활 불편을 하나 더 찾고 있습니다. 문 연 약국, 무더위 쉼터, 공공 와이파이처럼 매일 쓰는 정보 중에서 다음 지도를 준비합니다.",
    stats: [
      { label: "상태", value: "준비 중" },
      { label: "후보", value: "3가지" },
      { label: "공개", value: "순차" },
    ],
    bullets: [
      "문 연 약국·야간 약국",
      "무더위·한파 쉼터",
      "공공 와이파이·공공도서관",
    ],
    dataNote: "주제가 정해지면 이 자리에서 안내합니다",
    updated: "2026-11-30",
    status: "soon",
    accent: "soon",
  },
];

export const LIVE_SERVICES = SERVICES.filter((s) => s.status === "live");
