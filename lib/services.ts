export type ServiceStat = { label: string; value: string };

export type Service = {
  slug: "dalbit" | "parking" | "pharmacy" | "ev" | "camping" | "minwon";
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
  accent: "moon" | "parking" | "pharmacy" | "ev" | "camping" | "minwon" | "soon";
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
    slug: "pharmacy",
    emoji: "💊",
    name: "약국찾기",
    subtitle: "전국 심야·공휴일·야간 운영 약국",
    url: "https://pharmacy.gonggongmap.com",
    href: "https://pharmacy.gonggongmap.com",
    description:
      "밤 10시가 넘었거나 일요일·공휴일에 처방전을 조제해야 할 때, 지금 문을 연 약국을 찾습니다. 전국 약국 24,953곳의 요일별 영업시간과 심야·공휴일 운영 여부, 전화번호를 시·도와 시·군·구별로 정리했습니다.",
    stats: [
      { label: "등록 약국", value: "24,953곳" },
      { label: "심야 운영", value: "836곳" },
      { label: "일요일 운영", value: "5,804곳" },
    ],
    bullets: [
      "현재 시각 기준 영업 중 여부 표시",
      "심야·일요일·공휴일 운영으로 골라 보기",
      "전화 바로 연결·지도 길찾기",
    ],
    dataNote: "중앙응급의료센터 응급의료포털 E-Gen 약국 찾기 · 2026.11.30 수집",
    updated: "2026-11-30",
    status: "live",
    accent: "pharmacy",
  },
  {
    slug: "ev",
    emoji: "⚡",
    name: "전기차찾기",
    subtitle: "전국 전기차 충전소 · 급속/완속·커넥터",
    url: "https://ev.gonggongmap.com",
    href: "https://ev.gonggongmap.com",
    description:
      "장거리 이동 전이나 충전이 급할 때, 남은 충전기와 출력까지 확인하고 갈 수 있습니다. 전국 공용 충전소 33,954곳과 충전기 98,481기를 급속·완속, 커넥터 타입, 운영기관별로 정리했습니다.",
    stats: [
      { label: "충전소", value: "33,954곳" },
      { label: "공용 충전기", value: "98,481기" },
      { label: "급속 충전기", value: "17,503기" },
    ],
    bullets: [
      "급속·완속과 충전기 출력, 커넥터 확인",
      "운영기관·이용 시간으로 골라 보기",
      "지도 길찾기 바로 연결",
    ],
    dataNote: "한국환경공단 전국전기차충전소표준데이터·한국전력공사 충전소 현황 · 2026.12.01 수집",
    updated: "2026-12-01",
    status: "live",
    accent: "ev",
  },
  {
    slug: "camping",
    emoji: "🏕️",
    name: "캠핑찾기",
    subtitle: "전국 등록 캠핑장 · 오토캠핑·글램핑·카라반",
    url: "https://camping.gonggongmap.com",
    href: "https://camping.gonggongmap.com",
    description:
      "주말 가족 캠핑이나 차박·글램핑을 떠나기 전, 등록된 합법 야영장인지 먼저 확인하세요. 전국 등록 캠핑장 4,664곳의 위치와 시설 유형(일반·오토·글램핑·카라반), 반려동물 동반·전기·온수 여부를 시·도와 시·군·구별로 정리했습니다.",
    stats: [
      { label: "등록 캠핑장", value: "4,664곳" },
      { label: "지역 페이지", value: "1,720p" },
      { label: "유형 분류", value: "4가지" },
    ],
    bullets: [
      "일반야영장·자동차야영장·글램핑·카라반 구분",
      "반려동물 동반·전기·온수·와이파이 시설 확인",
      "지도 길찾기·예약 링크 바로 연결",
    ],
    dataNote: "한국관광공사 고캠핑·행정안전부 전국야영장표준데이터 · 2026.12.01 수집",
    updated: "2026-12-01",
    status: "live",
    accent: "camping",
  },
  {
    slug: "minwon",
    emoji: "🪪",
    name: "민원발급기찾기",
    subtitle: "전국 무인민원발급기 · 24시간/주말 운영시간",
    url: "https://minwon.gonggongmap.com",
    href: "https://minwon.gonggongmap.com",
    description:
      "주민등록등본이나 가족관계증명서가 갑자기 필요할 때, 지금 열려 있고 그 서류가 실제로 나오는 발급기를 찾습니다. 전국 무인민원발급기 5,811곳의 위치와 운영시간, 24시간·주말 운영 여부, 기기별 발급 가능 서류를 시·도와 시·군·구별로 정리했습니다.",
    stats: [
      { label: "등록 발급기", value: "5,811곳" },
      { label: "24시간 운영", value: "2,091곳" },
      { label: "주말·공휴일", value: "3,915곳" },
    ],
    bullets: [
      "현재 시각 기준 이용 가능 여부 표시",
      "24시간·주말·공휴일 운영으로 골라 보기",
      "가족관계증명서·등기부등본 발급 가능 여부 확인",
    ],
    dataNote: "행정안전부 전국무인민원발급정보표준데이터(공공데이터포털) · 2026.12.2 수집",
    updated: "2026-12-02",
    status: "live",
    accent: "minwon",
  },
];

export const LIVE_SERVICES = SERVICES.filter((s) => s.status === "live");
