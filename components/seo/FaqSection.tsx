import type { Faq } from "@/sanity/lib/queries";

// Native <details>: zero JS, text stays in server HTML for crawlers.
export default function FaqSection({ items }: { items?: Faq[] | null }) {
  if (!items?.length) return null;
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <h2 className="font-heading text-2xl md:text-3xl text-ocean-blue mb-6">Tanya Jawab</h2>
      <div className="divide-y divide-ocean-blue/10 rounded-2xl bg-white shadow-sm">
        {items.map((f) => (
          <details key={f.pertanyaan} className="group p-5">
            <summary className="cursor-pointer list-none font-semibold text-ocean-blue flex justify-between gap-4">
              {f.pertanyaan}
              <span className="transition-transform group-open:rotate-45" aria-hidden>+</span>
            </summary>
            <p className="mt-3 text-earth/80 leading-relaxed whitespace-pre-line">{f.jawaban}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export const faqJsonLd = (items?: Faq[] | null) =>
  items?.length
    ? [
        {
          "@type": "FAQPage",
          mainEntity: items.map((f) => ({
            "@type": "Question",
            name: f.pertanyaan,
            acceptedAnswer: { "@type": "Answer", text: f.jawaban },
          })),
        },
      ]
    : [];
