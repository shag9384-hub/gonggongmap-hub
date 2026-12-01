import { SITE } from "@/lib/site";

/**
 * 구글 애드센스 ads.txt
 *
 * NEXT_PUBLIC_ADSENSE_ID(ca-pub-...) 가 설정되면 애드센스 공식 형식으로 응답합니다.
 * 설정 전에는 404나 빈 응답 대신, ads.txt 문법에 맞는 주석만 담은 200 텍스트를 돌려줘
 * 승인 심사나 크롤링에서 오류로 잡히지 않게 합니다.
 *
 * 예) NEXT_PUBLIC_ADSENSE_ID=ca-pub-0000000000000000
 *   → google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0
 */
export const dynamic = "force-static";

const GOOGLE_TAG_ID = "f08c47fec0942fa0";
// 환경변수가 비어 있어도 계정 기본 게시자 ID로 응답한다.
const DEFAULT_ADSENSE_ID = "ca-pub-6276301031742679";

function toPublisherId(adsenseId: string): string {
  const trimmed = adsenseId.trim();
  return trimmed.startsWith("ca-") ? trimmed.slice(3) : trimmed;
}

export function GET() {
  const ids = (SITE.adsenseId || DEFAULT_ADSENSE_ID)
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);

  const body = ids.length
    ? ids.map((id) => `google.com, ${toPublisherId(id)}, DIRECT, ${GOOGLE_TAG_ID}`).join("\n") + "\n"
    : [
        `# ${SITE.domain} ads.txt`,
        "# NEXT_PUBLIC_ADSENSE_ID 가 아직 설정되지 않아 판매자 정보가 비어 있습니다.",
        "# 애드센스 계정 ID(ca-pub-...)를 호스팅 환경변수에 넣고 다시 배포하면 이 파일이 자동으로 채워집니다.",
        "# 그 전까지 이 도메인에 허용된 광고 판매자는 없습니다.",
        "",
      ].join("\n");

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
