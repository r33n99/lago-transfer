"use client";

import { getRoute, vehicles } from "@/lib/data";
import { calculateQuote } from "@/lib/pricing";
import { useBookingStore } from "@/store/booking-store";

export function StepVehicle() {
  const { routeId, tripType, time, passengers, vehicleSlug, setVehicle, next, back } =
    useBookingStore();

  const route = routeId ? getRoute(routeId) : undefined;
  if (!route) return null;

  const options = vehicles.filter((v) => v.seats >= passengers);

  return (
    <section aria-labelledby="step-vehicle-title">
      <h2 id="step-vehicle-title" className="font-display text-2xl font-semibold text-pine">
        Pick your car
      </h2>
      <p className="mt-1 text-sm text-ink/60">
        {route.from} → {route.to}, {passengers} {passengers === 1 ? "passenger" : "passengers"}
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-3" role="radiogroup" aria-label="Vehicle class">
        {options.map((v) => {
          const quote = calculateQuote({ route, vehicle: v, tripType, pickupTime: time });
          const selected = vehicleSlug === v.slug;
          return (
            <button
              key={v.slug}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setVehicle(v.slug)}
              className={`rounded-2xl border p-5 text-left transition-colors ${
                selected ? "border-lago bg-paper ring-2 ring-lago" : "border-line bg-paper hover:border-lago"
              }`}
            >
              <h3 className="font-display text-xl font-semibold text-pine">{v.name}</h3>
              <p className="mt-1 text-xs text-ink/60">
                {v.seats} passengers · {v.luggage} bags
              </p>
              <p className="mt-4">
                <span className="font-display text-2xl font-semibold text-lago">€{quote.total}</span>
                {quote.nightSurcharge > 0 ? (
                  <span className="ml-2 text-xs text-brass">incl. night surcharge</span>
                ) : null}
              </p>
              <p className="mt-2 text-xs text-ink/55">{v.examples[0]}</p>
            </button>
          );
        })}
      </div>

      {options.length < vehicles.length ? (
        <p className="mt-4 text-xs text-ink/55">
          Some classes are hidden — they don&apos;t seat {passengers} passengers.
        </p>
      ) : null}

      <div className="mt-8 flex gap-3">
        <button
          type="button"
          onClick={back}
          className="rounded-full border border-line px-7 py-3 font-medium text-ink/70 transition-colors hover:border-ink"
        >
          Back
        </button>
        <button
          type="button"
          onClick={next}
          disabled={!vehicleSlug}
          className="rounded-full bg-pine px-7 py-3 font-medium text-paper transition-colors hover:bg-lago-deep disabled:cursor-not-allowed disabled:opacity-40"
        >
          Passenger details
        </button>
      </div>
    </section>
  );
}
