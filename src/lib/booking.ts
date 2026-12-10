import { DRIVER_DAY_RATE, lkr, site, type Vehicle } from "./data";

export type BookingMode = "self" | "driver";

const DAY_MS = 86_400_000;

/** Whole hire days between two yyyy-mm-dd dates. Same day or invalid input counts as 1 day; reversed dates count as 1. */
export function hireDays(start: string, end: string): number {
  const a = Date.parse(start + "T00:00:00Z");
  const b = Date.parse(end + "T00:00:00Z");
  if (Number.isNaN(a) || Number.isNaN(b)) return 1;
  return Math.max(1, Math.round((b - a) / DAY_MS));
}

/** The mode a vehicle is actually hired in, given what the customer picked. */
export function effectiveMode(v: Vehicle, picked: BookingMode): BookingMode {
  if (v.mode === "driver") return "driver";
  if (v.mode === "self") return "self";
  return picked;
}

/** Daily rate including the driver allowance where one is added. */
export function dailyRate(v: Vehicle, picked: BookingMode): number {
  const mode = effectiveMode(v, picked);
  // Vehicles listed as driver-only already include the driver in their rate.
  return v.rate + (mode === "driver" && v.mode === "both" ? DRIVER_DAY_RATE : 0);
}

export function estimate(v: Vehicle, picked: BookingMode, start: string, end: string) {
  const days = hireDays(start, end);
  const rate = dailyRate(v, picked);
  return { days, rate, total: days * rate };
}

export function waLink(message: string, number = site.whatsapp): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function bookingMessage(input: { v: Vehicle; mode: BookingMode; pickup: string; start: string; end: string; name: string }): string {
  const { v, mode, pickup, start, end, name } = input;
  const e = estimate(v, mode, start, end);
  return [
    "Hi NS, booking request:",
    `Vehicle: ${v.name}`,
    `Mode: ${effectiveMode(v, mode) === "self" ? "Self-drive" : "With driver"}`,
    `Pickup: ${pickup.trim() || "not given"}`,
    `Dates: ${start} to ${end} (${e.days} day${e.days === 1 ? "" : "s"})`,
    `Estimate: ${lkr(e.total)} (fuel extra)`,
    `Name: ${name.trim() || "not given"}`,
  ].join("\n");
}

/** Builds a labelled WhatsApp message from form fields, skipping empty ones. */
export function formMessage(intro: string, fields: [label: string, value: string][]): string {
  return [intro, ...fields.filter(([, v]) => v.trim()).map(([l, v]) => `${l}: ${v.trim()}`)].join("\n");
}
