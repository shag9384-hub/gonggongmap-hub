import Link from "next/link";
import { SITE } from "@/lib/site";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <span
      className={`flex items-center justify-center rounded-xl bg-gradient-to-br from-brand-800 to-brand-600 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#d1fae5" strokeWidth="1.7">
        <path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0c0 5.4 6.5 11 6.5 11Z" strokeLinejoin="round" />
        <path d="M12 12.2a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z" />
      </svg>
    </span>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink-200 bg-white/95 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${SITE.name} 홈`}>
          <LogoMark />
          <span className="leading-tight">
            <span className="block text-[17px] font-extrabold tracking-tight text-ink-900">{SITE.name}</span>
            <span className="block text-[11px] font-medium tracking-tight text-ink-500">{SITE.domain}</span>
          </span>
        </Link>

        <nav aria-label="주요 메뉴" className="flex items-center gap-0.5 text-[13px] font-semibold text-ink-600 sm:gap-1 sm:text-[14px]">
          <Link href="/#services" className="rounded-lg px-2.5 py-2 hover:bg-ink-100 hover:text-ink-900">
            서비스
          </Link>
          <Link href="/guides" className="rounded-lg px-2.5 py-2 hover:bg-ink-100 hover:text-ink-900">
            가이드
          </Link>
          <Link href="/about" className="hidden rounded-lg px-2.5 py-2 hover:bg-ink-100 hover:text-ink-900 sm:block">
            소개
          </Link>
          <Link
            href="/contact"
            className="rounded-lg border border-ink-200 px-2.5 py-1.5 text-ink-800 hover:border-brand-600 hover:text-brand-700"
          >
            문의
          </Link>
        </nav>
      </div>
    </header>
  );
}
