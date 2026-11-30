# 공공맵 (gonggongmap.com) — 루트 허브

공공데이터로 만든 생활 지도 서비스(달빛찾기·무료주차찾기)를 묶는 공식 허브 사이트입니다.
Next.js(App Router) + TypeScript + Tailwind CSS 정적 사이트로, Vercel에 그대로 배포할 수 있습니다.

## 페이지

| 경로 | 내용 |
| --- | --- |
| `/` | 히어로 · 서비스 카드 3개(운영 2 + 준비 중 1) · 상황별 안내 · 정보 생산 방식 · 데이터 출처·기준일 · 가이드 미리보기 · 운영 원칙 · FAQ(9문항) |
| `/guides` | 가이드 4편 목록 + 집필 원칙 |
| `/guides/dalbit-vs-emergency` | 야간 소아 진료와 응급실 선택 기준 |
| `/guides/free-parking-checklist` | 무료 공영주차장 확인 5단계 |
| `/guides/public-data-guide` | 데이터 출처·갱신·한계 |
| `/guides/local-life-info` | 우리 동네 생활 정보 6가지 |
| `/about` | 서비스 소개 · 데이터 출처 · 편집 원칙 · 운영 주체·비용 |
| `/privacy` | 개인정보처리방침 (애드센스 쿠키·제3자 광고 안내 포함) |
| `/contact` | 문의·정보 제보 절차 |
| `/ads.txt` | `NEXT_PUBLIC_ADSENSE_ID` 기반 애드센스 ads.txt |
| `/sitemap.xml`, `/robots.txt` | `https://gonggongmap.com` 기준 |

## 로컬 실행

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## 환경변수

`.env.example` 참고. 모두 선택 사항이며, 없으면 사이트는 그대로 동작합니다.

| 변수 | 용도 | 없을 때 |
| --- | --- | --- |
| `NEXT_PUBLIC_ADSENSE_ID` | 애드센스 계정 ID(`ca-pub-…`) | `google-adsense-account` 메타태그·스크립트를 넣지 않고, `ads.txt`는 판매자 미등록 주석 파일(200)로 응답 |
| `NEXT_PUBLIC_SITE_URL` | canonical·OG·sitemap 기준 URL | `https://gonggongmap.com` |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | 서치콘솔 소유확인(추가) | 기본 인증값 2개만 출력 |
| `NEXT_PUBLIC_NAVER_SITE_VERIFICATION` | 네이버 서치어드바이저 소유확인 | 메타태그 없음 |

## Vercel 배포

1. 빈 GitHub 저장소 `gonggongmap-hub`를 만들고 이 폴더를 푸시합니다.
2. Vercel에서 저장소를 Import → Framework `Next.js` 그대로 → Deploy.
3. Settings → Domains 에서 `gonggongmap.com`(apex)과 `www.gonggongmap.com` 연결. 기존 서브도메인(`dalbit`, `parking`)은 그대로 둡니다.
4. 애드센스 승인 후 `NEXT_PUBLIC_ADSENSE_ID`를 추가하고 재배포하면 `ads.txt`와 메타태그가 자동으로 채워집니다.
5. 배포 후 `https://gonggongmap.com/sitemap.xml`을 서치콘솔·서치어드바이저에 제출합니다.

## 데이터·문구 관리 지점

- 서비스 카드 수치와 소개: `lib/services.ts`
- 홈 FAQ: `lib/faq.ts`
- 가이드 본문: `lib/guides.ts` (블록 단위 조판, 표·체크리스트 지원)
- 사이트명·연락처·기준일: `lib/site.ts`
- OG 이미지 재생성: `python3 scripts/make_og.py` (Noto Sans KR 필요)

## 검증 (2026-11-30, 로컬 프로덕션 빌드)

- `npm run build` 통과 (Next.js 16.4.6, 정적 페이지 15개: `/`, `/guides`, 가이드 4편, `/about`, `/privacy`, `/contact`, `/_not-found`, `/ads.txt`, `/icon.svg`, `/robots.txt`, `/sitemap.xml`)
- 390×844 · 1440×900 두 뷰포트에서 9개 페이지 전부 가로 오버플로 0px, 콘솔 에러 0건, `h1` 각 1개
- 모든 페이지 canonical·description·OG 이미지(`https://gonggongmap.com/og.png`) 출력, JSON-LD 문법 오류 0건
- 내부 링크 전부 200, 외부 서비스(`dalbit.`·`parking.`) 200, 없는 경로는 404
- `/ads.txt` 200(애드센스 ID 미설정 시 안내 주석), `/robots.txt`·`/sitemap.xml`이 `https://gonggongmap.com` 기준으로 출력
- 가이드 표는 640px 미만에서 카드형으로 전환되어 시간 표기가 잘리지 않음

검증 스크립트: `qa/check.py`(렌더링·오버플로·콘솔), `qa/final.py`(링크·JSON-LD·응답), `qa/shots.py`(스크린샷).

## 콘텐츠 원칙

- 모든 수치는 공개 자료(E-Gen, 공공데이터포털 표준데이터)에 근거하며, 화면에 원본 기준일과 수집일을 표시합니다.
- 의료기관·주차장 운영 주체가 아니라는 안내와 응급 시 119 안내를 전 페이지에 둡니다.
- 애드센스 심사를 고려해 서비스 소개·이용 가이드·FAQ·개인정보처리방침·문의 안내를 실제 분량으로 작성했습니다.
