"use client";

import { routes } from "@/lib/data";
import { useBookingStore } from "@/store/booking-store";
import type { TripType } from "@/lib/pricing";

const inputClass =
  "w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm outline-none transition-colors focus:border-lago";

export function StepRoute() {
  const { routeId, tripType, date, time, passengers, setRoute, setTrip, next } = useBookingStore();

  const today = new Date().toISOString().slice(0, 10);
  const canContinue = Boolean(routeId && date && time);

  return (
    <section aria-labelledby="step-trip-title">
      <h2 id="step-trip-title" className="font-display text-2xl font-semibold text-pine">
        Where are we taking you?
      </h2>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="sm:col-span-2 text-sm">
          <span className="mb-1.5 block font-medium">Route</span>
          <select
            className={inputClass}
            value={routeId ?? ""}
            onChange={(e) => setRoute(e.target.value)}
          >
            <option value="" disabled>
              Choose a route
            </option>
            {routes.map((r) => (
              <option key={r.id} value={r.id}>
                {r.from} → {r.to} ({r.minutes} min)
              </option>
            ))}
          </select>
        </label>

        <fieldset className="sm:col-span-2 text-sm">
          <legend className="mb-1.5 block font-medium">Trip type</legend>
          <div className="flex gap-2">
            {(["one-way", "return"] as TripType[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTrip({ tripType: t })}
                aria-pressed={tripType === t}
                className={`rounded-full px-5 py-2 text-sm transition-colors ${
                  tripType === t
                    ? "bg-pine text-paper"
                    : "border border-line bg-paper text-ink/70 hover:border-lago"
                }`}
              >
                {t === "one-way" ? "One way" : "Return (−10% on the way back)"}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="text-sm">
          <span className="mb-1.5 block font-medium">Pickup date</span>
          <input
            type="date"
            min={today}
            className={inputClass}
            value={date}
            onChange={(e) => setTrip({ date: e.target.value })}
          />
        </label>

        <label className="text-sm">
          <span className="mb-1.5 block font-medium">Pickup time</span>
          <input
            type="time"
            className={inputClass}
            value={time}
            onChange={(e) => setTrip({ time: e.target.value })}
          />
        </label>

        <label className="text-sm">
          <span className="mb-1.5 block font-medium">Passengers</span>
          <select
            className={inputClass}
            value={passengers}
            onChange={(e) => setTrip({ passengers: Number(e.target.value) })}
          >
            {Array.from({ length: 7 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-4 text-xs text-ink/55">
        Pickups between 22:00 and 06:00 carry a 15% night surcharge — it&apos;s shown in the price
        before you pay.
      </p>

      <button
        type="button"
        onClick={next}
        disabled={!canContinue}
        className="mt-8 rounded-full bg-pine px-7 py-3 font-medium text-paper transition-colors hover:bg-lago-deep disabled:cursor-not-allowed disabled:opacity-40"
      >
        Choose a vehicle
      </button>
    </section>
  );
}
