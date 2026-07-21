"use client";

import { useState } from "react";
import { passengerSchema, type PassengerDetails } from "@/lib/validation";
import { useBookingStore } from "@/store/booking-store";

type Errors = Partial<Record<keyof PassengerDetails, string>>;

const inputClass =
  "w-full rounded-xl border bg-paper px-4 py-3 text-sm outline-none transition-colors focus:border-lago";

export function StepDetails() {
  const { details, setDetails, next, back } = useBookingStore();
  const [errors, setErrors] = useState<Errors>({});

  function validateField(name: keyof PassengerDetails, value: string) {
    const result = passengerSchema.shape[name].safeParse(value);
    setErrors((prev) => ({
      ...prev,
      [name]: result.success ? undefined : result.error.issues[0]?.message,
    }));
  }

  function handleContinue() {
    const result = passengerSchema.safeParse(details);
    if (result.success) {
      setErrors({});
      next();
      return;
    }
    const next_: Errors = {};
    for (const issue of result.error.issues) {
      const key = issue.path[0] as keyof PassengerDetails;
      next_[key] ??= issue.message;
    }
    setErrors(next_);
  }

  function field(
    name: keyof PassengerDetails,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
  ) {
    const error = errors[name];
    return (
      <label className="text-sm">
        <span className="mb-1.5 block font-medium">{label}</span>
        <input
          {...props}
          value={details[name] ?? ""}
          onChange={(e) => setDetails({ [name]: e.target.value })}
          onBlur={(e) => validateField(name, e.target.value)}
          aria-invalid={Boolean(error)}
          className={`${inputClass} ${error ? "border-red-700" : "border-line"}`}
        />
        {error ? (
          <span role="alert" className="mt-1 block text-xs text-red-700">
            {error}
          </span>
        ) : null}
      </label>
    );
  }

  return (
    <section aria-labelledby="step-details-title">
      <h2 id="step-details-title" className="font-display text-2xl font-semibold text-pine">
        Who&apos;s travelling?
      </h2>
      <p className="mt-1 text-sm text-ink/60">
        The chauffeur greets the lead passenger by name; the voucher goes to this email.
      </p>

      <div className="mt-6 grid max-w-2xl gap-4 sm:grid-cols-2">
        {field("fullName", "Full name", { autoComplete: "name", placeholder: "Anna Rossi" })}
        {field("email", "Email", { type: "email", autoComplete: "email", placeholder: "anna@example.com" })}
        {field("phone", "Phone", { type: "tel", autoComplete: "tel", placeholder: "+39 333 000 0000" })}
        {field("flightNumber", "Flight number (optional)", { placeholder: "AZ 1234" })}
        <label className="text-sm sm:col-span-2">
          <span className="mb-1.5 block font-medium">Notes for the chauffeur (optional)</span>
          <textarea
            rows={3}
            value={details.notes ?? ""}
            onChange={(e) => setDetails({ notes: e.target.value })}
            placeholder="Child seat, extra stop, ski luggage…"
            className={`${inputClass} border-line resize-none`}
          />
        </label>
      </div>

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
          onClick={handleContinue}
          className="rounded-full bg-pine px-7 py-3 font-medium text-paper transition-colors hover:bg-lago-deep"
        >
          Review booking
        </button>
      </div>
    </section>
  );
}
