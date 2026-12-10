import type { Metadata } from "next";
import { SignupForm } from "@/components/SignupForm";
import { districts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Driver Connect: Driving Jobs & Side Income in Sri Lanka",
  description: "Join NS Driver Connect. Drive for tours, airport runs and weddings on your own schedule and earn commission per trip.",
  alternates: { canonical: "/driver-connect" },
};

export default function DriverConnectPage() {
  return (
    <section className="band"><div className="wrap join">
      <div>
        <span className="tag">Drivers</span>
        <h1 style={{ marginTop: 12 }}>Driver Connect: earn on your own schedule</h1>
        <p className="lead">Pick the days you are free. We send you trips that match your licence and area, and you earn on every hire you complete.</p>
        <div className="rules" style={{ marginTop: 24, gridTemplateColumns: "minmax(0,1fr)" }}>
          <div><h3>Who can join</h3><ul>
            <li>Valid driving licence for the vehicle class</li>
            <li>Police clearance report and a clean driving record</li>
            <li>Smartphone with WhatsApp</li>
            <li>English is a plus for tourist trips</li></ul></div>
          <div><h3>Trips you can take</h3><ul>
            <li>Airport pickups and drops</li>
            <li>Day tours and multi-day round trips</li>
            <li>Wedding and event driving</li>
            <li>Corporate staff transport</li></ul></div>
        </div>
      </div>
      <div className="form">
        <h2 style={{ fontSize: 28 }}>Apply to drive</h2>
        <SignupForm intro="Hi NS, I want to join Driver Connect:" submit="Apply to drive" fields={[
          { id: "dName", label: "Full name", required: true },
          { id: "dPhone", label: "Mobile", type: "tel", required: true },
          { id: "dLic", label: "Licence classes", placeholder: "B1, B, D1", required: true },
          { id: "dDist", label: "Home district", type: "select", options: districts },
          { id: "dLang", label: "Languages", defaultValue: "Sinhala, English" },
          { id: "dWhen", label: "Available", type: "select", options: ["Weekends", "Weekdays", "Full time", "Tours of several days"] },
        ]} />
      </div>
    </div></section>
  );
}
