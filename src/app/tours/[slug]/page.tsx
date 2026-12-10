import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { tours } from "@/lib/data";
import { waLink } from "@/lib/booking";
import { JsonLd } from "@/lib/jsonld";

export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const key = (await params).slug;
  const t = tours.find((x) => x.slug === key);
  if (!t) return {};
  return { title: `${t.title} (${t.duration.split(" · ")[0]})`, description: `${t.summary} ${t.price} ${t.unit}.`, alternates: { canonical: `/tours/${t.slug}` } };
}

export default async function TourPage({ params }: Props) {
  const key = (await params).slug;
  const t = tours.find((x) => x.slug === key);
  if (!t) notFound();
  return (
    <section className="band"><div className="wrap" style={{ maxWidth: 900 }}>
      <p className="crumbs"><Link href="/tours">Tours</Link> / {t.title}</p>
      <h1>{t.title}</h1>
      <p className="lead">{t.duration}</p>
      <p style={{ marginTop: 20, fontSize: 18 }}>{t.summary}</p>
      <h2 style={{ margin: "32px 0 14px", fontSize: 28 }}>Route</h2>
      <ol className="itin">{t.stops.map((s) => <li key={s}>{s}</li>)}</ol>
      <p style={{ marginTop: 24 }}><strong style={{ fontSize: 26 }}>{t.price}</strong> <span className="lead">{t.unit}</span></p>
      <a className="btn" style={{ marginTop: 16 }} target="_blank" rel="noopener" href={waLink(`Hi NS, I would like details on the tour: ${t.title}`)}>Ask about this tour on WhatsApp</a>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "TouristTrip", name: t.title, description: t.summary,
        itinerary: { "@type": "ItemList", itemListElement: t.stops.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s })) } }} />
    </div></section>
  );
}
