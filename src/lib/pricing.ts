import type { TransferRoute, VehicleClass } from "./data";

export type TripType = "one-way" | "return";

export interface QuoteInput {
  route: Pick<TransferRoute, "km">;
  vehicle: Pick<VehicleClass, "baseFare" | "perKm">;
  tripType: TripType;
  /** Pickup time as "HH:MM" (24h). */
  pickupTime: string;
}

export interface Quote {
  base: number;
  distance: number;
  nightSurcharge: number;
  total: number;
}

const NIGHT_SURCHARGE_RATE = 0.15;
const RETURN_MULTIPLIER = 1.9; // second leg at 10% off
const MIN_FARE = 60;

/** Night window: 22:00–05:59 inclusive. */
export function isNightPickup(pickupTime: string): boolean {
  const match = /^(\d{1,2}):\d{2}$/.exec(pickupTime);
  if (!match) return false;
  const hours = Number(match[1]);
  return hours >= 22 || hours < 6;
}

/** Round up to the nearest 5 EUR so prices read clean. */
export function roundFare(value: number): number {
  return Math.ceil(value / 5) * 5;
}

export function calculateQuote(input: QuoteInput): Quote {
  const { route, vehicle, tripType, pickupTime } = input;

  const base = vehicle.baseFare;
  const distance = vehicle.perKm * route.km;

  let oneWay = Math.max(base + distance, MIN_FARE);
  const nightSurcharge = isNightPickup(pickupTime) ? oneWay * NIGHT_SURCHARGE_RATE : 0;
  oneWay += nightSurcharge;

  const total = roundFare(tripType === "return" ? oneWay * RETURN_MULTIPLIER : oneWay);

  return {
    base: Math.round(base),
    distance: Math.round(distance),
    nightSurcharge: Math.round(nightSurcharge),
    total,
  };
}
