import { beforeEach, describe, expect, it } from "vitest";
import { maxReachableStep, useBookingStore } from "./booking-store";

// zustand/persist falls back gracefully without sessionStorage in node,
// but we stub it to keep the console clean.
const memory = new Map<string, string>();
globalThis.sessionStorage = {
  getItem: (k: string) => memory.get(k) ?? null,
  setItem: (k: string, v: string) => void memory.set(k, v),
  removeItem: (k: string) => void memory.delete(k),
  clear: () => memory.clear(),
  key: () => null,
  length: 0,
} as Storage;

beforeEach(() => {
  useBookingStore.getState().reset();
});

describe("booking store", () => {
  it("clears the chosen vehicle when the route changes", () => {
    const s = useBookingStore.getState();
    s.setRoute("mxp-como");
    s.setVehicle("first");
    expect(useBookingStore.getState().vehicleSlug).toBe("first");

    useBookingStore.getState().setRoute("mxp-stmoritz");
    expect(useBookingStore.getState().vehicleSlug).toBeNull();
  });

  it("ignores unknown routes and vehicles", () => {
    const s = useBookingStore.getState();
    s.setRoute("not-a-route");
    s.setVehicle("not-a-vehicle");
    expect(useBookingStore.getState().routeId).toBeNull();
    expect(useBookingStore.getState().vehicleSlug).toBeNull();
  });

  it("blocks skipping ahead of incomplete steps", () => {
    useBookingStore.getState().goTo(4);
    expect(useBookingStore.getState().step).toBe(1);

    useBookingStore.getState().setRoute("mxp-como");
    useBookingStore.getState().setTrip({ date: "2026-08-01" });
    useBookingStore.getState().goTo(4);
    expect(useBookingStore.getState().step).toBe(2);
  });

  it("computes the max reachable step from state", () => {
    expect(maxReachableStep({ routeId: null, date: "", vehicleSlug: null })).toBe(1);
    expect(maxReachableStep({ routeId: "mxp-como", date: "2026-08-01", vehicleSlug: null })).toBe(2);
    expect(maxReachableStep({ routeId: "mxp-como", date: "2026-08-01", vehicleSlug: "van" })).toBe(4);
  });
});
