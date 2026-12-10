import type { Metadata } from "next";
import { Faq } from "@/components/Faq";

export const metadata: Metadata = {
  title: "Vehicle Rental FAQ: Requirements, Prices & Delivery",
  description: "What you need to rent a vehicle in Sri Lanka, typical daily prices, delivery, tourist licences and how to partner with NS.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <section className="band"><div className="wrap" style={{ maxWidth: 900 }}>
      <h1 style={{ marginBottom: 20 }}>Questions people ask before renting</h1>
      <Faq />
    </div></section>
  );
}
