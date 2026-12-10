import type { Metadata } from "next";
import Link from "next/link";
import { FleetGrid } from "@/components/FleetGrid";
import { BookingBar } from "@/components/BookingBar";
import { categories } from "@/lib/data";

export const metadata: Metadata = {
  title: "Vehicle Rental Fleet & Daily Rates in Sri Lanka",
  description: "Every NS vehicle with model, seats, gearbox, fuel and daily rate: scooters, tuk-tuks, cars, SUVs, vans, buses and wedding cars.",
  alternates: { canonical: "/fleet" },
};

export default function FleetPage() {
  return (
    <section className="band" style={{ paddingLeft: 0, paddingRight: 0 }}><div className="wrap" style={{ padding: "0 max(5vw,16px)" }}>
      <h1>Our fleet and daily rates</h1>
      <p className="lead">Rates are per day with 100 km included. Driver-only vehicles include the driver in the rate.</p>
      <div className="cats" style={{ margin: "28px 0" }}>
        {categories.map((c) => <Link key={c.slug} href={`/fleet/${c.slug}`}><h3>{c.name}</h3><p>{c.blurb}</p></Link>)}
      </div>
      <FleetGrid />
    </div><div style={{ marginTop: 48 }}><BookingBar /></div></section>
  );
}
