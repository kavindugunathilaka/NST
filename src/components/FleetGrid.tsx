"use client";
import Link from "next/link";
import { useState } from "react";
import { categories, fleet, lkr, type Vehicle } from "@/lib/data";
import { VehicleIcon } from "./VehicleIcon";

const modeLabel = (m: Vehicle["mode"]) => (m === "self" ? "Self-drive" : m === "driver" ? "With driver" : "Self-drive or driver");

export function VehicleCard({ v }: { v: Vehicle }) {
  return (
    <article className="car">
      <div className="pic"><VehicleIcon icon={v.icon} /></div>
      <div className="body">
        <h3>{v.name}</h3>
        <div className="spec"><span>{v.seats} seats</span><span>{v.gearbox}</span><span>{v.fuel}</span><span>{modeLabel(v.mode)}</span></div>
        <div className="price"><b>{lkr(v.rate)}</b><small>per day</small></div>
        <Link className="btn alt" href="#book" onClick={() => window.dispatchEvent(new CustomEvent("ns:pick", { detail: v.slug }))}>Book this</Link>
      </div>
    </article>
  );
}

/** Filterable grid. Pass `only` to lock it to one category (category pages). */
export function FleetGrid({ only }: { only?: string }) {
  const [cat, setCat] = useState<string>(only ?? "all");
  const list = fleet.filter((v) => cat === "all" || v.category === cat);
  return (
    <>
      {!only && (
        <div className="chips" role="group" aria-label="Filter by type">
          {[{ slug: "all", name: "All" }, ...categories].map((c) => (
            <button key={c.slug} type="button" className="chip" aria-pressed={cat === c.slug} onClick={() => setCat(c.slug)}>{c.name}</button>
          ))}
        </div>
      )}
      <div className="fleet" style={{ marginTop: 20 }}>
        {list.map((v) => <VehicleCard key={v.slug} v={v} />)}
      </div>
      {list.length === 0 && <p className="lead">No vehicles in this group yet. Message us and we will find one.</p>}
    </>
  );
}
