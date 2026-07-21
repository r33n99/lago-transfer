import { NextResponse } from "next/server";
import { bookingRequestSchema } from "@/lib/validation";
import { getRoute, getVehicle } from "@/lib/data";
import { calculateQuote } from "@/lib/pricing";

/** Booking refs look like LG-7K3FQ — unambiguous alphabet, easy to read over the phone. */
function generateRef(): string {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let ref = "";
  for (let i = 0; i < 5; i += 1) {
    ref += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `LG-${ref}`;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = bookingRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 422 },
    );
  }

  const route = getRoute(parsed.data.routeId);
  const vehicle = getVehicle(parsed.data.vehicleSlug);
  if (!route || !vehicle) {
    return NextResponse.json({ error: "Unknown route or vehicle" }, { status: 422 });
  }

  // The server recomputes the price — the client-side quote is display only.
  const quote = calculateQuote({
    route,
    vehicle,
    tripType: parsed.data.tripType,
    pickupTime: parsed.data.time,
  });

  // Simulate payment provider latency. In production this is where
  // a Stripe PaymentIntent would be created and confirmed.
  await new Promise((resolve) => setTimeout(resolve, 700));

  return NextResponse.json({ ref: generateRef(), total: quote.total }, { status: 201 });
}
