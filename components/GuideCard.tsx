import Link from "next/link";
import type { Guide } from "@/lib/guides";

export default function GuideCard({ guide, compact = false }: { guide: Guide; compact?: boolean }) {
  return (
    <Link
      href={`/guides/${guide.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-ink-200 bg-white p-5 transition-colors hover:border-brand-500 hover:bg-brand-50/30"
    >
      <div className="flex items-center gap-2 text-[12px] font-semibold text-brand-700">
        <span aria-hidden="true">{guide.emoji}</span>
        <span>{guide.category}</span>
        <span className="text-ink-300" aria-hidden="true">
          ·
        </span>
        <span className="text-ink-400">{guide.readMinutes}분</span>
      </div>
      <h3
        className={`mt-2 font-extrabold leading-snug tracking-tight text-ink-900 group-hover:text-brand-800 ${
          compact ? "text-[15.5px]" : "text-[16.5px]"
        }`}
      >
        {guide.title}
      </h3>
      {!compact && <p className="mt-2 line-clamp-3 text-[13.5px] leading-[1.75] text-ink-500">{guide.summary}</p>}
      <p className="mt-auto pt-3 text-[12.5px] font-semibold text-brand-700">읽기 →</p>
    </Link>
  );
}
