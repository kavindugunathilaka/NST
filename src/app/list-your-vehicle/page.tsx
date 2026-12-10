import type { Metadata } from "next";
import { SignupForm } from "@/components/SignupForm";
import { districts } from "@/lib/data";

export const metadata: Metadata = {
  title: "List Your Vehicle for Rent in Sri Lanka",
  description: "Earn from your car, van, bike or three-wheeler. NS inspects, lists and rents your vehicle and pays you after every hire.",
  alternates: { canonical: "/list-your-vehicle" },
};

export default function ListVehiclePage() {
  return (
    <section className="band"><div className="wrap join">
      <div>
        <span className="tag">Vehicle owners</span>
        <h1 style={{ marginTop: 12 }}>Earn from your vehicle</h1>
        <p className="lead">You keep ownership and choose the days it is available. NS finds the customer, checks their documents and handles the hire.</p>
        <div className="rules" style={{ marginTop: 24, gridTemplateColumns: "minmax(0,1fr)" }}>
          <div><h3>What we need</h3><ul>
            <li>Valid revenue licence and emission test certificate</li>
            <li>Comprehensive insurance that covers rent-a-car use</li>
            <li>Vehicle in good mechanical and body condition</li>
            <li>Owner NIC and registration book (CR)</li></ul></div>
          <div><h3>How it works</h3><ul>
            <li>Register below and we call you within a day</li>
            <li>Free inspection and photos</li>
            <li>Listed on the NS fleet with your agreed rate</li>
            <li>Paid after every completed hire</li></ul></div>
        </div>
      </div>
      <div className="form">
        <h2 style={{ fontSize: 28 }}>Register your vehicle</h2>
        <SignupForm intro="Hi NS, I want to list my vehicle:" submit="Register vehicle" fields={[
          { id: "oName", label: "Owner name", required: true },
          { id: "oPhone", label: "Mobile", type: "tel", required: true },
          { id: "oType", label: "Vehicle type", type: "select", options: ["Motorbike or scooter", "Three-wheeler", "Car", "SUV", "Van", "Bus", "Luxury or wedding car"], defaultValue: "Car" },
          { id: "oModel", label: "Model and year", placeholder: "Toyota Axio 2016", required: true },
          { id: "oDist", label: "District", type: "select", options: districts },
          { id: "oMode", label: "Rent out as", type: "select", options: ["Self-drive and with driver", "With driver only", "Self-drive only"] },
        ]} />
      </div>
    </div></section>
  );
}
