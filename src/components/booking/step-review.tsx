"use client";

import { useState } from "react";
import { getRoute, getVehicle } from "@/lib/data";
import { calculateQuote } from "@/lib/pricing";
import { bookingRequestSchema } from "@/lib/validation";
import { useBookingStore } from "@/store/booking-store";
import { RouteLine } from "@/components/route-line";

export function StepReview() {
  const store = useBookingStore();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const route = store.routeId ? getRoute(store.routeId) : undefined;
  const vehicle = store.vehicleSlug ? getVehicle(store.vehicleSlug) : undefined;
  if (!route || !vehicle) return null;

  const quote = calculateQuote({
    route,
    vehicle,
    tripType: store.tripType,
    pickupTime: store.time,
  });

  async function handleConfirm() {
    setError(null);

    const payload = bookingRequestSchema.safeParse({
      routeId: store.routeId,
      vehicleSlug: store.vehicleSlug,
      tripType: store.tripType,
      date: store.date,
      time: store.time,
      passengers: store.passengers,
      details: store.details,
    });
    if (!payload.success) {
      setError("Something in the form isn't valid — check the previous steps.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload.data),
      });
      if (!res.ok) {
        throw new Error(`Booking failed with status ${res.status}`);
      }
      const data: { ref: string } = await res.json();
      store.confirm(data.ref);
    } catch {
      setError("Couldn't confirm the booking. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section aria-labelledby="step-review-title">
      <h2 id="step-review-title" className="font-display text-2xl font-semibold text-pine">
        Review & confirm
      </h2>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border border-line bg-paper p-6">
          <RouteLine from={route.from} to={route.to} meta={`${route.minutes} min`} />
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            <div>
              <dt className="text-ink/55">Pickup</dt>
              <dd className="font-medium">
                {store.date} at {store.time}
              </dd>
            </div>
            <div>
              <dt className="text-ink/55">Trip</dt>
              <dd className="font-medium">{store.tripType === "return" ? "Return" : "One way"}</dd>
            </div>
            <div>
              <dt className="text-ink/55">Vehicle</dt>
              <dd className="font-medium">{vehicle.name}</dd>
            </div>
            <div>
              <dt className="text-ink/55">Passengers</dt>
              <dd className="font-medium">{store.passengers}</dd>
            </div>
            <div>
              <dt className="text-ink/55">Lead passenger</dt>
              <dd className="font-medium">{store.details.fullName}</dd>
            </div>
            <div>
              <dt className="text-ink/55">Voucher to</dt>
              <dd className="font-medium">{store.details.email}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl bg-pine p-6 text-paper">
          <h3 className="text-sm font-medium text-paper/70">Price</h3>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-paper/70">Base fare</dt>
              <dd>€{quote.base}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-paper/70">Distance ({route.km} km)</dt>
              <dd>€{quote.distance}</dd>
            </div>
            {quote.nightSurcharge > 0 ? (
              <div className="flex justify-between">
                <dt className="text-paper/70">Night surcharge (15%)</dt>
                <dd>€{quote.nightSurcharge}</dd>
              </div>
            ) : null}
            {store.tripType === "return" ? (
              <div className="flex justify-between">
                <dt className="text-paper/70">Return leg (−10%)</dt>
                <dd>×1.9</dd>
              </div>
            ) : null}
          </dl>
          <div className="mt-4 flex justify-between border-t border-paper/20 pt-4">
            <span className="text-paper/70">Total</span>
            <span className="font-display text-3xl font-semibold text-brass">€{quote.total}</span>
          </div>
          <p className="mt-3 text-xs text-paper/55">
            Demo checkout — no card is charged. In production this step creates a Stripe
            PaymentIntent.
          </p>
        </div>
      </div>

      {error ? (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <div className="mt-8 flex gap-3">
        <button
          type="button"
          onClick={store.back}
          disabled={submitting}
          className="rounded-full border border-line px-7 py-3 font-medium text-ink/70 transition-colors hover:border-ink disabled:opacity-40"
        >
          Back
        </button>
        <button
          type="button"
          onClick={handleConfirm}
          disabled={submitting}
          className="rounded-full bg-brass px-7 py-3 font-medium text-pine transition-colors hover:bg-lago hover:text-paper disabled:cursor-wait disabled:opacity-60"
        >
          {submitting ? "Confirming…" : `Confirm — €${quote.total}`}
        </button>
      </div>
    </section>
  );
}
