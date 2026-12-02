import Link from "next/link";
import type { Service } from "@/lib/services";

const ACCENT: Record<Service["accent"], { ring: string; badge: string; emoji: string; dot: string }> = {
  moon: {
    ring: "border-brand-200 hover:border-brand-500",
    badge: "bg-brand-50 text-brand-800",
    emoji: "bg-brand-900/5",
    dot: "bg-brand-600",
  },
  parking: {
    ring: "border-accent-100 hover:border-accent-600",
    badge: "bg-accent-50 text-accent-700",
    emoji: "bg-accent-50",
    dot: "bg-accent-600",
  },
  pharmacy: {
    ring: "border-violet-100 hover:border-violet-600",
    badge: "bg-violet-50 text-violet-700",
    emoji: "bg-violet-50",
    dot: "bg-violet-600",
  },
  ev: {
    ring: "border-amber-100 hover:border-amber-600",
    badge: "bg-amber-50 text-amber-700",
    emoji: "bg-amber-50",
    dot: "bg-amber-600",
  },
  camping: {
    ring: "border-emerald-200 hover:border-emerald-600",
    badge: "bg-emerald-50 text-emerald-700",
    emoji: "bg-emerald-50",
    dot: "bg-emerald-600",
  },
  minwon: {
    ring: "border-rose-100 hover:border-rose-600",
    badge: "bg-rose-50 text-rose-700",
    emoji: "bg-rose-50",
    dot: "bg-rose-600",
  },
  soon: {
    ring: "border-dashed border-ink-300 hover:border-ink-400",
    badge: "bg-ink-100 text-ink-600",
    emoji: "bg-ink-100",
    dot: "bg-ink-400",
  },
};

export default function ServiceCard({ service }: { service: Service }) {
  const a = ACCENT[service.accent];
  const isLive = service.status === "live";

  return (
    <article
      className={`flex h-full flex-col rounded-2xl border bg-white p-5 shadow-card transition-colors sm:p-6 ${a.ring}`}
    >
      <div className="flex items-start gap-3">
        <span className={`flex h-11 w-11 flex-none items-center justify-center rounded-xl text-[22px] ${a.emoji}`} aria-hidden="true">
          {service.emoji}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[18px] font-extrabold tracking-tight text-ink-900">{service.name}</h3>
            <span className={`chip ${a.badge}`}>{isLive ? "운영 중" : "준비 중"}</span>
          </div>
          <p className="mt-0.5 text-[13px] font-medium leading-snug text-ink-500">{service.subtitle}</p>
        </div>
      </div>

      <p className="mt-3.5 text-[14px] leading-[1.8] text-ink-600">{service.description}</p>

      <dl className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-ink-50 px-3 py-3">
        {service.stats.map((s) => (
          <div key={s.label} className="text-center">
            <dt className="text-[11px] font-medium text-ink-500">{s.label}</dt>
            <dd className="mt-0.5 text-[15px] font-extrabold tracking-tight text-ink-900">{s.value}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-4 space-y-1.5 text-[13.5px] text-ink-600">
        {service.bullets.map((b) => (
          <li key={b} className="flex gap-2">
            <span className={`mt-[7px] h-1.5 w-1.5 flex-none rounded-full ${a.dot}`} aria-hidden="true" />
            <span>{b}</span>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-[11.5px] leading-relaxed text-ink-400">{service.dataNote}</p>

      <div className="mt-auto pt-4">
        {isLive ? (
          <a
            href={service.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full"
          >
            {service.name} 열기 <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <Link href={service.href} className="btn btn-ghost w-full">
            다음 주제 제안하기
          </Link>
        )}
      </div>
    </article>
  );
}
