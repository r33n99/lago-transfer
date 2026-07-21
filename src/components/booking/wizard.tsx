"use client";

import { useEffect, useState } from "react";
import { useBookingStore, maxReachableStep, type Step } from "@/store/booking-store";
import { StepRoute } from "./step-route";
import { StepVehicle } from "./step-vehicle";
import { StepDetails } from "./step-details";
import { StepReview } from "./step-review";
import { Confirmation } from "./confirmation";

const steps: { id: Step; label: string }[] = [
  { id: 1, label: "Trip" },
  { id: 2, label: "Vehicle" },
  { id: 3, label: "Passenger" },
  { id: 4, label: "Review" },
];

export function BookingWizard({ preselectedRoute }: { preselectedRoute?: string }) {
  const step = useBookingStore((s) => s.step);
  const routeId = useBookingStore((s) => s.routeId);
  const date = useBookingStore((s) => s.date);
  const vehicleSlug = useBookingStore((s) => s.vehicleSlug);
  const confirmationRef = useBookingStore((s) => s.confirmationRef);
  const goTo = useBookingStore((s) => s.goTo);
  const setRoute = useBookingStore((s) => s.setRoute);

  // The store is persisted to sessionStorage, so its client state can differ
  // from the server-rendered markup. Render the wizard only after mount.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (preselectedRoute && !useBookingStore.getState().routeId) {
      setRoute(preselectedRoute);
    }
  }, [preselectedRoute, setRoute]);

  if (!mounted) {
    return <div className="h-96 animate-pulse rounded-2xl bg-paper" aria-hidden />;
  }

  if (confirmationRef) return <Confirmation />;

  const reachable = maxReachableStep({ routeId, date, vehicleSlug });

  return (
    <div>
      <ol className="flex items-center gap-2" aria-label="Booking steps">
        {steps.map((s, i) => {
          const active = s.id === step;
          const enabled = s.id <= reachable;
          return (
            <li key={s.id} className="flex flex-1 items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(s.id)}
                disabled={!enabled}
                aria-current={active ? "step" : undefined}
                className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-sm transition-colors ${
                  active
                    ? "bg-pine text-paper"
                    : enabled
                      ? "text-ink/70 hover:bg-paper"
                      : "cursor-not-allowed text-ink/35"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${active ? "bg-brass" : "bg-current opacity-50"}`}
                  aria-hidden
                />
                {s.label}
              </button>
              {i < steps.length - 1 ? (
                <span className="flex-1 border-t border-dashed border-ink/25" aria-hidden />
              ) : null}
            </li>
          );
        })}
      </ol>

      <div className="mt-8">
        {step === 1 && <StepRoute />}
        {step === 2 && <StepVehicle />}
        {step === 3 && <StepDetails />}
        {step === 4 && <StepReview />}
      </div>
    </div>
  );
}
