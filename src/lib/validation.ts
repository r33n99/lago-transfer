import { z } from "zod";

export const passengerSchema = z.object({
  fullName: z.string().trim().min(2, "Enter the lead passenger's full name"),
  email: z.string().trim().email("Enter a valid email — the voucher goes there"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,18}$/, "Enter a phone number with country code"),
  flightNumber: z
    .string()
    .trim()
    .max(10, "Flight numbers are at most 10 characters")
    .optional()
    .or(z.literal("")),
  notes: z.string().trim().max(300, "Keep notes under 300 characters").optional().or(z.literal("")),
});

export type PassengerDetails = z.infer<typeof passengerSchema>;

export const bookingRequestSchema = z.object({
  routeId: z.string().min(1),
  vehicleSlug: z.string().min(1),
  tripType: z.enum(["one-way", "return"]),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pick a pickup date"),
  time: z.string().regex(/^\d{2}:\d{2}$/, "Pick a pickup time"),
  passengers: z.number().int().min(1).max(7),
  details: passengerSchema,
});

export type BookingRequest = z.infer<typeof bookingRequestSchema>;
