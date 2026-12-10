import { describe, expect, it } from "vitest";
import { bookingMessage, dailyRate, effectiveMode, estimate, formMessage, hireDays, waLink } from "../booking";
import { DRIVER_DAY_RATE, categories, fleet, tours } from "../data";

const bySlug = (s: string) => fleet.find((v) => v.slug === s)!;
const axio = bySlug("toyota-axio"); // mode: both
const kdh = bySlug("toyota-kdh"); // mode: driver
const dio = bySlug("honda-dio"); // mode: self

describe("hireDays", () => {
  it("counts nights between dates", () => expect(hireDays("2026-12-13", "2026-12-17")).toBe(4));
  it("treats same-day hire as one day", () => expect(hireDays("2026-12-13", "2026-12-13")).toBe(1));
  it("never goes below one for reversed dates", () => expect(hireDays("2026-12-17", "2026-12-13")).toBe(1));
  it("handles empty input (server render before dates exist)", () => expect(hireDays("", "")).toBe(1));
  it("is not thrown off by month and year boundaries", () => expect(hireDays("2026-12-30", "2027-01-02")).toBe(3));
});

describe("mode and rate", () => {
  it("forces driver-only vehicles to driver mode", () => expect(effectiveMode(kdh, "self")).toBe("driver"));
  it("forces self-only vehicles to self mode", () => expect(effectiveMode(dio, "driver")).toBe("self"));
  it("adds driver allowance only to vehicles that can be self-driven", () => {
    expect(dailyRate(axio, "driver")).toBe(axio.rate + DRIVER_DAY_RATE);
    expect(dailyRate(axio, "self")).toBe(axio.rate);
    expect(dailyRate(kdh, "driver")).toBe(kdh.rate);
  });
  it("estimates total = days × rate", () => expect(estimate(axio, "self", "2026-12-13", "2026-12-17").total).toBe(4 * axio.rate));
});

describe("WhatsApp messages", () => {
  it("encodes the message into a wa.me link", () => {
    const url = waLink("a b\nc&d", "94770000000");
    expect(url).toBe("https://wa.me/94770000000?text=a%20b%0Ac%26d");
  });
  it("builds a booking message with fallbacks for empty fields", () => {
    const m = bookingMessage({ v: kdh, mode: "self", pickup: " ", start: "2026-12-13", end: "2026-12-14", name: "" });
    expect(m).toContain("Mode: With driver");
    expect(m).toContain("Pickup: not given");
    expect(m).toContain("(1 day)");
    expect(m).toContain("Name: not given");
  });
  it("skips empty form fields", () => {
    expect(formMessage("Hi", [["Name", "Asha"], ["Phone", "  "]])).toBe("Hi\nName: Asha");
  });
});

describe("content integrity", () => {
  it("every vehicle belongs to a known category", () => {
    const known = new Set(categories.map((c) => c.slug));
    for (const v of fleet) expect(known.has(v.category), v.slug).toBe(true);
  });
  it("every category has at least one vehicle (no empty SEO pages)", () => {
    for (const c of categories) expect(fleet.some((v) => v.category === c.slug), c.slug).toBe(true);
  });
  it("slugs are unique", () => {
    for (const list of [fleet, tours, categories]) expect(new Set(list.map((x) => x.slug)).size).toBe(list.length);
  });
});
