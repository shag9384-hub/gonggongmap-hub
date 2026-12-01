import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";

// 구글 서치콘솔 소유확인 (gonggongmap.com 루트 도메인)
const GOOGLE_SITE_VERIFICATIONS = Array.from(
  new Set(
    [
      "zEdS_O6yQFSd031DidXVmeI5XsRNAnKDbTNDHmqK_sE",
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      "L9H3yyiSvBU74Wcs2WPfZPKk6NVMZ0nSxYdr_k-RsHE",
    ].filter((v): v is string => Boolean(v && v.trim()))
  )
);

// 네이버 서치어드바이저 소유확인 — 환경변수 없이도 항상 출력되도록 기본값을 함께 둔다
const NAVER_SITE_VERIFICATIONS = Array.from(
  new Set(
    ["98269189b032a5ebf810bb176f936986f3a14c5b", process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION].filter(
      (v): v is string => Boolean(v && v.trim())
    )
  )
);

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "공공맵 — 공공데이터로 한눈에 찾는 생활 지도",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: {
    google: GOOGLE_SITE_VERIFICATIONS,
    other: {
      "naver-site-verification": NAVER_SITE_VERIFICATIONS,
      ...(SITE.adsenseId ? { "google-adsense-account": SITE.adsenseId } : {}),
    },
  },
  category: "생활 정보",
};

export const viewport: Viewport = {
  themeColor: "#0d9488",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      {/* 애드센스 소유확인·광고 스크립트는 크롤러가 실제 HTML <head>에서 읽어야 하므로
          next/script(afterInteractive) 대신 <head> 안의 일반 script 태그로 출력한다. */}
      <head>
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE.adsenseId}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-white"
        >
          본문 바로가기
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
