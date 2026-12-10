import Link from "next/link";
import { HeroScene } from "@/components/HeroScene";
import { BookingBar } from "@/components/BookingBar";
import { FleetGrid } from "@/components/FleetGrid";
import { TourCard } from "@/components/TourCard";
import { Faq } from "@/components/Faq";
import { tours } from "@/lib/data";

const services = [
  ["Self-drive rentals", "Daily, weekly and monthly rates. Comprehensive insurance, 24-hour breakdown help and doorstep delivery."],
  ["Vehicle with driver", "Licensed, background-checked drivers who know the roads, speak English and Sinhala, and wait while you sightsee."],
  ["Wedding & VIP cars", "Mercedes, BMW and vintage cars with ribbon and flower dressing, a uniformed chauffeur and on-time arrival."],
  ["Airport transfers", "Flight-tracked pickups from Katunayake and Mattala, a name board at arrivals and free waiting for an hour."],
  ["Corporate & event fleets", "Monthly staff transport, buses for events and one invoice for the whole fleet."],
  ["Group & overseas tours", "Round-island tours, pilgrimages, school trips and year-end group holidays abroad, fully arranged."],
];

export default function Home() {
  return (
    <>
      <header className="hero">
        <div className="top">
          <h1>Rent any vehicle in Sri Lanka, from a scooter to a wedding Benz</h1>
          <div style={{ display: "grid", gap: 14 }}>
            <p>Self-drive or with a driver. Clear daily rates, island-wide delivery and one WhatsApp line that answers.</p>
            <div className="facts">{["Bikes & tuk-tuks", "Cars & SUVs", "Vans & buses", "Wedding cars", "Airport pickups"].map((f) => <span key={f}>{f}</span>)}</div>
          </div>
        </div>
        <HeroScene />
      </header>
      <BookingBar overlap />

      <section className="band" id="fleet"><div className="wrap">
        <div className="head"><div><h2>Our fleet, with real daily rates</h2><p className="lead">Every vehicle shows its model, seats, gearbox and price before you call. Rates are per day for 100 km; extra km and driver allowance are listed on the booking.</p></div>
          <Link className="btn alt" href="/fleet">Full fleet by type</Link></div>
        <FleetGrid />
      </div></section>

      <section className="band" id="services" style={{ background: "var(--panel)" }}><div className="wrap">
        <div className="head"><div><h2>One line for every trip</h2><p className="lead">From a one-hour airport run to a two-week tour, the same team plans the vehicle, the driver and the route.</p></div></div>
        <div className="svc">{services.map(([t, d]) => <div key={t}><i /><h3>{t}</h3><p>{d}</p></div>)}</div>
      </div></section>

      <section className="band tours" id="tours"><div className="wrap">
        <div className="head"><div><h2>Tours with the price on the page</h2><p className="lead">Fixed itineraries you can book as they are, or tell us your dates and we will reshape them.</p></div></div>
        <div className="tgrid">{tours.map((t) => <TourCard key={t.slug} t={t} />)}</div>
      </div></section>

      <section className="band"><div className="wrap">
        <div className="head"><div><h2>Earn from your vehicle or your driving</h2><p className="lead">NS does not need to own every car. Owners list vehicles, drivers join Driver Connect, and we bring the bookings.</p></div></div>
        <div className="join">
          <div className="form"><span className="tag">Vehicle owners</span><h3>List your vehicle</h3>
            <ul><li>Valid revenue licence, emission test and comprehensive insurance</li><li>Free inspection before listing</li><li>You set the days it is available; we handle the customer</li><li>Paid after every completed hire</li></ul>
            <Link className="btn" href="/list-your-vehicle" style={{ alignSelf: "start" }}>Register a vehicle</Link></div>
          <div className="form"><span className="tag">Drivers</span><h3>Driver Connect: drive with us</h3>
            <ul><li>Side income on your own schedule, paid per trip</li><li>Commission on every hire you complete</li><li>Valid licence for the class, clean record and police report</li><li>Tour driving, airport runs and weddings</li></ul>
            <Link className="btn" href="/driver-connect" style={{ alignSelf: "start" }}>Apply to drive</Link></div>
        </div>
      </div></section>

      <section className="band" style={{ background: "var(--panel)" }}><div className="wrap">
        <div className="head"><h2>How booking works</h2></div>
        <div className="steps">
          <div><h3>Choose</h3><p>Pick a vehicle and dates here, or just message us what you need.</p></div>
          <div><h3>Confirm</h3><p>We confirm the exact car, total price and deposit on WhatsApp within 30 minutes.</p></div>
          <div><h3>Verify</h3><p>Send your NIC or passport and licence photo. Pay the deposit by bank transfer or card.</p></div>
          <div><h3>Drive</h3><p>We deliver the vehicle or the driver picks you up. Return it and get your deposit back the same day.</p></div>
        </div>
      </div></section>

      <section className="band" id="rules"><div className="wrap">
        <div className="head"><h2>Rental rules, stated up front</h2></div>
        <div className="rules">
          <div><h3>Self-drive requirements</h3><ul>
            <li>Age 23 or over, licence held for at least two years</li>
            <li>Sri Lankan NIC, or passport with an International Driving Permit endorsed by the AA of Ceylon</li>
            <li>Refundable deposit, from LKR 25,000 for cars</li>
            <li>100 km a day included; extra km charged per km</li>
            <li>Return with the same fuel level; no smoking in the vehicle</li></ul></div>
          <div><h3>With-driver hires</h3><ul>
            <li>Driver allowance and meals included in day rates</li>
            <li>Night stay allowance on multi-day tours</li>
            <li>Highway tolls and parking paid by the customer</li>
            <li>Free cancellation up to 48 hours before pickup</li>
            <li>Driver hours: up to 10 hours a day, overtime per hour</li></ul></div>
        </div>
      </div></section>

      <section className="band" style={{ background: "var(--panel)" }}><div className="wrap" style={{ maxWidth: 900 }}>
        <h2 style={{ marginBottom: 14 }}>Questions people ask before renting</h2>
        <Faq limit={4} />
        <p className="note"><Link href="/faq">All questions</Link></p>
      </div></section>

      <section className="band cta"><div className="wrap">
        <div><h2>Tell us where you are going</h2><p style={{ marginTop: 8 }}>One message gets you a vehicle, a driver and a price.</p></div>
        <a className="btn" href="#book">Start a booking</a>
      </div></section>
    </>
  );
}
