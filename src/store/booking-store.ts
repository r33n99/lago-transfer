import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { TripType } from "@/lib/pricing";
import type { PassengerDetails } from "@/lib/validation";
import { getRoute, getVehicle } from "@/lib/data";

export type Step = 1 | 2 | 3 | 4;

interface BookingState {
  step: Step;
  routeId: string | null;
  tripType: TripType;
  date: string;
  time: string;
  passengers: number;
  vehicleSlug: string | null;
  details: PassengerDetails;
  confirmationRef: string | null;

  setRoute: (routeId: string) => void;
  setTrip: (patch: Partial<Pick<BookingState, "tripType" | "date" | "time" | "passengers">>) => void;
  setVehicle: (slug: string) => void;
  setDetails: (patch: Partial<PassengerDetails>) => void;
  goTo: (step: Step) => void;
  next: () => void;
  back: () => void;
  confirm: (ref: string) => void;
  reset: () => void;
}

const emptyDetails: PassengerDetails = {
  fullName: "",
  email: "",
  phone: "",
  flightNumber: "",
  notes: "",
};

const initial = {
  step: 1 as Step,
  routeId: null,
  tripType: "one-way" as TripType,
  date: "",
  time: "12:00",
  passengers: 2,
  vehicleSlug: null,
  details: emptyDetails,
  confirmationRef: null,
};

/** A step is reachable only when everything before it is complete. */
export function maxReachableStep(s: Pick<BookingState, "routeId" | "date" | "vehicleSlug">): Step {
  if (!s.routeId || !s.date) return 1;
  if (!s.vehicleSlug || !getVehicle(s.vehicleSlug)) return 2;
  return 4;
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      ...initial,

      setRoute: (routeId) => {
        if (!getRoute(routeId)) return;
        // Changing the route invalidates the chosen vehicle price — clear it.
        set({ routeId, vehicleSlug: null });
      },
      setTrip: (patch) => set(patch),
      setVehicle: (slug) => {
        if (!getVehicle(slug)) return;
        set({ vehicleSlug: slug });
      },
      setDetails: (patch) => set({ details: { ...get().details, ...patch } }),

      goTo: (step) => {
        const allowed = maxReachableStep(get());
        set({ step: step <= allowed ? step : allowed });
      },
      next: () => get().goTo(Math.min(get().step + 1, 4) as Step),
      back: () => set({ step: Math.max(get().step - 1, 1) as Step }),

      confirm: (ref) => set({ confirmationRef: ref }),
      reset: () => set({ ...initial }),
    }),
    {
      name: "lago-booking",
      storage: createJSONStorage(() => sessionStorage),
      partialize: ({ step, routeId, tripType, date, time, passengers, vehicleSlug, details }) => ({
        step,
        routeId,
        tripType,
        date,
        time,
        passengers,
        vehicleSlug,
        details,
      }),
    },
  ),
);
