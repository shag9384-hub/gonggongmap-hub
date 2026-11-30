import type { Faq as FaqItem } from "@/lib/faq";

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export default function Faq({ items, heading = "자주 묻는 질문" }: { items: FaqItem[]; heading?: string }) {
  return (
    <section aria-labelledby="faq-title">
      <h2 id="faq-title" className="text-[21px] font-extrabold tracking-tight text-ink-900 sm:text-[24px]">
        {heading}
      </h2>
      <div className="mt-4 divide-y divide-ink-200 overflow-hidden rounded-2xl border border-ink-200 bg-white">
        {items.map((item) => (
          <details key={item.q} className="faq-item group">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-3 px-4 py-4 text-[15px] font-bold leading-relaxed text-ink-900 hover:bg-ink-50 sm:px-5">
              <span className="flex-1">{item.q}</span>
              <span
                className="faq-plus mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-ink-100 text-[15px] font-bold leading-none text-ink-500 transition-transform"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <div className="px-4 pb-5 text-[14.5px] leading-[1.85] text-ink-600 sm:px-5">{item.a}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
