"use client";

import Link from "next/link";
import { getRoute, getVehicle } from "@/lib/data";
import { useBookingStore } from "@/store/booking-store";
import { RouteLine } from "@/components/route-line";

export function Confirmation() {
  const { confirmationRef, routeId, vehicleSlug, date, time, details, reset } = useBookingStore();
  const route = routeId ? getRoute(routeId) : undefined;
  const vehicle = vehicleSlug ? getVehicle(vehicleSlug) : undefined;

  return (
    <section className="mx-auto max-w-xl text-center">
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-brass">Booking confirmed</p>
      <h2 className="font-display mt-3 text-4xl font-semibold text-pine">
        See you at arrivals, {details.fullName.split(" ")[0] || "traveller"}.
      </h2>
      <p className="mt-3 text-ink/70">
        The voucher is on its way to {details.email || "your inbox"}. Your chauffeur will hold a
        sign with your name.
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-paper p-6 text-left">
        <p className="text-sm text-ink/55">Booking reference</p>
        <p className="font-mono text-2xl font-semibold tracking-widest text-lago">
          {confirmationRef}
        </p>
        {route ? (
          <div className="mt-5">
            <RouteLine from={route.from} to={route.to} meta={`${date} · ${time}`} />
          </div>
        ) : null}
        {vehicle ? <p className="mt-4 text-sm text-ink/70">{vehicle.name}</p> : null}
      </div>

      <div className="mt-8 flex justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-pine px-7 py-3 font-medium text-paper transition-colors hover:bg-lago-deep"
        >
          Book another transfer
        </button>
        <Link
          href="/"
          className="rounded-full border border-line px-7 py-3 font-medium text-ink/70 transition-colors hover:border-ink"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
