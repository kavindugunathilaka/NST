import type { Metadata } from "next";
import { TourCard } from "@/components/TourCard";
import { tours } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sri Lanka Tour Packages & Group Trips Abroad",
  description: "Priced Sri Lanka tour packages with a private car and driver, plus year-end group trips such as Vietnam.",
  alternates: { canonical: "/tours" },
};

export default function ToursPage() {
  return (
    <section className="band tours"><div className="wrap">
      <h1>Tours with the price on the page</h1>
      <p className="lead">Book an itinerary as it is, or send your dates and group size and we will reshape it.</p>
      <div className="tgrid" style={{ marginTop: 28 }}>{tours.map((t) => <TourCard key={t.slug} t={t} />)}</div>
    </div></section>
  );
}
