"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { fleet, lkr } from "@/lib/data";
import { bookingMessage, effectiveMode, estimate, type BookingMode } from "@/lib/booking";
import { WaOutput } from "./WaOutput";

const pad = (n: number) => String(n).padStart(2, "0");
const ymd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const plusDays = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return ymd(d); };
const noSubscribe = () => () => {};
// Default dates depend on the visitor's clock: empty on the server, filled on the client, no effect needed.
const useDefault = (n: number) => useSyncExternalStore(noSubscribe, () => plusDays(n), () => "");

export function BookingBar({ initialVehicle = "toyota-axio", overlap = false }: { initialVehicle?: string; overlap?: boolean }) {
  const [slug, setSlug] = useState(initialVehicle);
  const [picked, setPicked] = useState<BookingMode>("self");
  const [pickup, setPickup] = useState("Bandaranaike Airport (CMB)");
  const [startIn, setStart] = useState<string | null>(null);
  const [endIn, setEnd] = useState<string | null>(null);
  const defStart = useDefault(3);
  const defEnd = useDefault(7);
  const start = startIn ?? defStart;
  const end = endIn ?? defEnd;
  const [name, setName] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  // Fleet cards preselect a vehicle through a custom event.
  useEffect(() => {
    const onPick = (e: Event) => setSlug((e as CustomEvent<string>).detail);
    window.addEventListener("ns:pick", onPick);
    return () => window.removeEventListener("ns:pick", onPick);
  }, []);

  const v = fleet.find((x) => x.slug === slug) ?? fleet[0];
  const mode = effectiveMode(v, picked);
  const e = estimate(v, picked, start, end);

  return (
    <section className={overlap ? "book" : "book flat"} id="book" aria-label="Quick booking">
      <form className="bk" onSubmit={(ev) => { ev.preventDefault(); setMsg(bookingMessage({ v, mode: picked, pickup, start, end, name })); }}>
        <div className="wide">
          <label htmlFor="bType">Vehicle</label>
          <select id="bType" value={slug} onChange={(ev) => setSlug(ev.target.value)}>
            {fleet.map((x) => <option key={x.slug} value={x.slug}>{x.name} · {lkr(x.rate)}/day</option>)}
          </select>
        </div>
        <div>
          <span className="lbl" id="bModeL">Mode</span>
          <div className="seg" role="group" aria-labelledby="bModeL">
            {(["self", "driver"] as const).map((m) => (
              <button key={m} type="button" aria-pressed={mode === m} disabled={v.mode !== "both" && v.mode !== m} onClick={() => setPicked(m)}>
                {m === "self" ? "Self-drive" : "With driver"}
              </button>
            ))}
          </div>
        </div>
        <div className="wide">
          <label htmlFor="bFrom">Pickup location</label>
          <input id="bFrom" value={pickup} onChange={(ev) => setPickup(ev.target.value)} list="places" />
          <datalist id="places">{["Bandaranaike Airport (CMB)", "Colombo", "Gampaha", "Negombo", "Kandy", "Galle", "Ratnapura", "Ella"].map((p) => <option key={p} value={p} />)}</datalist>
        </div>
        <div><label htmlFor="bStart">From</label><input id="bStart" type="date" value={start} onChange={(ev) => setStart(ev.target.value)} /></div>
        <div><label htmlFor="bEnd">To</label><input id="bEnd" type="date" value={end} min={start} onChange={(ev) => setEnd(ev.target.value)} /></div>
        <div><label htmlFor="bName">Your name</label><input id="bName" value={name} onChange={(ev) => setName(ev.target.value)} placeholder="Name" autoComplete="name" /></div>
        <div className="est">
          <div>
            <small>{e.days} day{e.days === 1 ? "" : "s"} × {lkr(e.rate)}{e.rate !== v.rate ? " incl. driver" : ""}</small><br />
            <strong>{lkr(e.total)}</strong> <small>estimate, fuel extra</small>
          </div>
          <button className="btn" type="submit">Send booking on WhatsApp</button>
        </div>
      </form>
      <WaOutput message={msg} />
    </section>
  );
}
