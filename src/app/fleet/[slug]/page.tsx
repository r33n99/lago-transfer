import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getVehicle, routes, vehicles } from "@/lib/data";
import { calculateQuote } from "@/lib/pricing";
import { RouteLine } from "@/components/route-line";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return vehicles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const vehicle = getVehicle((await params).slug);
  if (!vehicle) return {};
  return {
    title: vehicle.name,
    description: `${vehicle.tagline}. ${vehicle.seats} passengers, ${vehicle.luggage} bags. Fixed-price transfers between Milan and the lakes.`,
  };
}

export default async function VehiclePage({ params }: PageProps) {
  const vehicle = getVehicle((await params).slug);
  if (!vehicle) notFound();

  return (
    <article className="mx-auto max-w-4xl px-5 py-16">
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-brass">Fleet</p>
      <h1 className="font-display mt-3 text-4xl font-semibold text-pine sm:text-5xl">
        {vehicle.name}
      </h1>
      <p className="mt-3 max-w-xl text-lg text-ink/70">{vehicle.tagline}</p>

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        <section className="rounded-2xl border border-line bg-paper p-6">
          <h2 className="font-medium">What&apos;s included</h2>
          <ul className="mt-4 space-y-2 text-sm text-ink/80">
            {vehicle.features.map((f) => (
              <li key={f} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lago" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs text-ink/55">Typical vehicles: {vehicle.examples.join(", ")}</p>
        </section>

        <section className="rounded-2xl border border-line bg-paper p-6">
          <h2 className="font-medium">Sample fares</h2>
          <ul className="mt-4 space-y-4">
            {routes
              .filter((r) => r.popular)
              .slice(0, 3)
              .map((r) => {
                const quote = calculateQuote({
                  route: r,
                  vehicle,
                  tripType: "one-way",
                  pickupTime: "12:00",
                });
                return (
                  <li key={r.id}>
                    <RouteLine from={r.from} to={r.to} meta={`€${quote.total}`} />
                  </li>
                );
              })}
          </ul>
        </section>
      </div>

      <Link
        href="/book"
        className="mt-10 inline-block rounded-full bg-pine px-7 py-3 font-medium text-paper transition-colors hover:bg-lago-deep"
      >
        Book a {vehicle.name}
      </Link>
    </article>
  );
}
