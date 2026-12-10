import Link from "next/link";
import { categories, districts, districtSlug, site } from "@/lib/data";

export function Footer() {
  return (
    <footer className="band">
      <div className="wrap">
        <div>
          <Link className="logo" href="/" style={{ color: "#fff" }}><b>NS</b> Travel &amp; Tourism</Link>
          <p style={{ marginTop: 10, maxWidth: "36ch" }}>Vehicle rental and travel across Sri Lanka. A unit of {site.parent}.</p>
        </div>
        <div><h3>Rent</h3>{categories.map((c) => <Link key={c.slug} href={`/fleet/${c.slug}`}>{c.name}</Link>)}</div>
        <div><h3>Areas</h3>{districts.slice(0, 6).map((d) => <Link key={d} href={`/rent-a-car/${districtSlug(d)}`}>Rent a car in {d}</Link>)}</div>
        <div>
          <h3>Partner &amp; contact</h3>
          <Link href="/list-your-vehicle">List your vehicle</Link>
          <Link href="/driver-connect">Driver Connect</Link>
          <Link href="/tours">Group tours</Link>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">WhatsApp: {site.phoneDisplay}</a>
          <span>{site.hours}</span>
        </div>
        <p className="fine">© {site.name}. Rates shown are per day and exclude fuel unless stated.</p>
      </div>
    </footer>
  );
}
