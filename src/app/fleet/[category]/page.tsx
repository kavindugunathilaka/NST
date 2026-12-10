import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FleetGrid } from "@/components/FleetGrid";
import { BookingBar } from "@/components/BookingBar";
import { categories, fleet, lkr } from "@/lib/data";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const key = (await params).category;
  const c = categories.find((x) => x.slug === key);
  if (!c) return {};
  const from = Math.min(...fleet.filter((v) => v.category === c.slug).map((v) => v.rate));
  return {
    title: c.title,
    description: `${c.blurb} From ${lkr(from)} per day. Book on WhatsApp with NS Travel & Tourism.`,
    alternates: { canonical: `/fleet/${c.slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const key = (await params).category;
  const c = categories.find((x) => x.slug === key);
  if (!c) notFound();
  const first = fleet.find((v) => v.category === c.slug);
  return (
    <>
      <section className="band"><div className="wrap">
        <p className="crumbs"><Link href="/fleet">Fleet</Link> / {c.name}</p>
        <h1>{c.title}</h1>
        <p className="lead">{c.blurb}</p>
        <FleetGrid only={c.slug} />
      </div></section>
      <div style={{ paddingBottom: 48 }}><BookingBar initialVehicle={first?.slug} /></div>
    </>
  );
}
