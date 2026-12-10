import Link from "next/link";
import type { Tour } from "@/lib/data";

export function TourCard({ t }: { t: Tour }) {
  return (
    <article className={`tour${t.featured ? " feat" : ""}`}>
      <small style={{ fontWeight: 600 }}>{t.duration}</small>
      <h3><Link href={`/tours/${t.slug}`}>{t.title}</Link></h3>
      <div className="stops">{t.stops.map((s) => <span key={s}>{s}</span>)}</div>
      <div className="meta"><b>{t.price}</b><small>{t.unit}</small></div>
      <Link className="btn" href={`/tours/${t.slug}`}>See the itinerary</Link>
    </article>
  );
}
