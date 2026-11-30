import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-16 sm:py-24">
      <p className="text-[13px] font-bold text-brand-700">404</p>
      <h1 className="mt-2 text-[26px] font-extrabold tracking-tight text-ink-900 sm:text-[32px]">
        찾으시는 페이지가 없습니다
      </h1>
      <p className="mt-2 max-w-xl text-[14.5px] leading-[1.8] text-ink-600">
        주소가 바뀌었거나 주소를 잘못 입력하셨을 수 있습니다. 아래에서 원하시는 지도로 바로 이동하세요.
      </p>
      <div className="mt-6 flex flex-col gap-2 sm:flex-row">
        <a href="https://dalbit.gonggongmap.com" className="btn btn-primary">
          🌙 달빛찾기
        </a>
        <a href="https://parking.gonggongmap.com" className="btn btn-ghost">
          🅿️ 무료주차찾기
        </a>
        <Link href="/" className="btn btn-ghost">
          홈으로
        </Link>
      </div>
      <p className="mt-6 text-[13px] text-ink-500">
        가이드에서 이용 방법을 확인할 수도 있습니다.{" "}
        <Link href="/guides" className="font-semibold text-brand-700 hover:underline">
          생활 가이드 보기 →
        </Link>
      </p>
    </div>
  );
}
