import { describe, expect, it } from "vitest";
import { calculateQuote, isNightPickup, roundFare } from "./pricing";

const route = { km: 41 };
const vehicle = { baseFare: 40, perKm: 1.9 };

describe("isNightPickup", () => {
  it("flags the 22:00–05:59 window", () => {
    expect(isNightPickup("22:00")).toBe(true);
    expect(isNightPickup("03:30")).toBe(true);
    expect(isNightPickup("05:59")).toBe(true);
    expect(isNightPickup("06:00")).toBe(false);
    expect(isNightPickup("12:00")).toBe(false);
  });

  it("does not throw on malformed input", () => {
    expect(isNightPickup("")).toBe(false);
  });
});

describe("roundFare", () => {
  it("rounds up to the nearest 5", () => {
    expect(roundFare(117.9)).toBe(120);
    expect(roundFare(120)).toBe(120);
  });
});

describe("calculateQuote", () => {
  it("computes base + per-km for a day one-way trip", () => {
    const q = calculateQuote({ route, vehicle, tripType: "one-way", pickupTime: "14:00" });
    // 40 + 1.9 * 41 = 117.9 -> 120
    expect(q.total).toBe(120);
    expect(q.nightSurcharge).toBe(0);
  });

  it("applies a 15% night surcharge", () => {
    const q = calculateQuote({ route, vehicle, tripType: "one-way", pickupTime: "23:15" });
    // 117.9 * 1.15 = 135.585 -> 140
    expect(q.total).toBe(140);
    expect(q.nightSurcharge).toBeGreaterThan(0);
  });

  it("prices a return trip at 1.9x before rounding", () => {
    const q = calculateQuote({ route, vehicle, tripType: "return", pickupTime: "14:00" });
    // 117.9 * 1.9 = 224.01 -> 225
    expect(q.total).toBe(225);
  });

  it("never quotes below the minimum fare", () => {
    const q = calculateQuote({
      route: { km: 2 },
      vehicle: { baseFare: 10, perKm: 1 },
      tripType: "one-way",
      pickupTime: "14:00",
    });
    expect(q.total).toBeGreaterThanOrEqual(60);
  });
});
