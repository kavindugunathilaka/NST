import { faqs } from "@/lib/data";
import { JsonLd } from "@/lib/jsonld";

export function Faq({ limit }: { limit?: number }) {
  const list = limit ? faqs.slice(0, limit) : faqs;
  return (
    <>
      {list.map((f, i) => (
        <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>
      ))}
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: list.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }} />
    </>
  );
}
