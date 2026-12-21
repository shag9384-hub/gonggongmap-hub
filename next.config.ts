import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  // 기본값은 .next. 로컬 검증 중 서버가 잡고 있는 빌드 폴더와 충돌하지 않도록
  // NEXT_DIST_DIR 로 빌드 폴더를 바꿀 수 있게 열어 둡니다. (Vercel은 기본값 사용)
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
