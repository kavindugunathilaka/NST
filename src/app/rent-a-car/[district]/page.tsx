import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookingBar } from "@/components/BookingBar";
import { FleetGrid } from "@/components/FleetGrid";
import { districts, districtSlug, fleet, lkr } from "@/lib/data";

export function generateStaticParams() {
  return districts.map((d) => ({ district: districtSlug(d) }));
}

type Props = { params: Promise<{ district: string }> };
const find = async (p: Props["params"]) => { const s = (await p).district; return districts.find((d) => districtSlug(d) === s); };
const from = Math.min(...fleet.filter((v) => v.category === "cars").map((v) => v.rate));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = await find(params);
  if (!d) return {};
  return {
    title: `Rent a Car in ${d} | Self-Drive & With Driver`,
    description: `Car, van, bike and tuk-tuk rental in ${d}, Sri Lanka. Cars from ${lkr(from)} a day, delivered to your door. Book on WhatsApp.`,
    alternates: { canonical: `/rent-a-car/${districtSlug(d)}` },
  };
}

export default async function DistrictPage({ params }: Props) {
  const d = await find(params);
  if (!d) notFound();
  return (
    <>
      <section className="band"><div className="wrap">
        <h1>Rent a car in {d}</h1>
        <p className="lead">Self-drive and chauffeur-driven vehicles delivered anywhere in {d} district. Cars start at {lkr(from)} a day with 100 km included.</p>
      </div></section>
      <div style={{ marginTop: 8 }}><BookingBar /></div>
      <section className="band"><div className="wrap"><FleetGrid /></div></section>
    </>
  );
}
