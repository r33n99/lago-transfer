import Link from "next/link";
import { routes, vehicles } from "@/lib/data";
import { calculateQuote } from "@/lib/pricing";
import { RouteLine } from "@/components/route-line";

function fromPrice(km: number): number {
  const cheapest = vehicles.reduce((a, b) => (a.baseFare + a.perKm * km < b.baseFare + b.perKm * km ? a : b));
  return calculateQuote({ route: { km }, vehicle: cheapest, tripType: "one-way", pickupTime: "12:00" }).total;
}

export default function HomePage() {
  return (
    <>
      <section className="bg-pine text-paper">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-brass">
            Private chauffeured transfers
          </p>
          <h1 className="font-display max-w-3xl text-4xl leading-tight font-semibold sm:text-6xl">
            Milan to the lake, door to door.
          </h1>
          <p className="mt-5 max-w-xl text-paper/75">
            Fixed prices agreed before you fly. Your chauffeur tracks the flight, meets you at
            arrivals and waits up to an hour — included.
          </p>
          <div className="mt-8 max-w-md">
            <RouteLine from="Malpensa MXP" to="Lake Como" meta="45 min" tone="light" />
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/book"
              className="rounded-full bg-brass px-7 py-3 font-medium text-pine transition-colors hover:bg-paper"
            >
              Book a transfer
            </Link>
            <Link
              href="/#routes"
              className="rounded-full border border-paper/30 px-7 py-3 font-medium text-paper transition-colors hover:border-paper"
            >
              See routes & prices
            </Link>
          </div>
        </div>
      </section>

      <section id="routes" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-20">
        <h2 className="font-display text-3xl font-semibold text-pine">Popular routes</h2>
        <p className="mt-2 max-w-xl text-ink/70">
          Every price below is final: tolls, waiting time and night pickups are already priced in at
          checkout.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {routes
            .filter((r) => r.popular)
            .map((route) => (
              <Link
                key={route.id}
                href={`/book?route=${route.id}`}
                className="group rounded-2xl border border-line bg-paper p-5 transition-colors hover:border-lago"
              >
                <RouteLine from={route.from} to={route.to} meta={`${route.minutes} min`} />
                <div className="mt-4 flex items-baseline justify-between">
                  <span className="text-sm text-ink/60">{route.km} km</span>
                  <span className="text-sm">
                    from{" "}
                    <span className="font-display text-xl font-semibold text-lago">
                      €{fromPrice(route.km)}
                    </span>
                  </span>
                </div>
                <span className="mt-3 inline-block text-sm font-medium text-lago group-hover:underline">
                  Book this route
                </span>
              </Link>
            ))}
        </div>
      </section>

      <section id="fleet" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-20">
        <h2 className="font-display text-3xl font-semibold text-pine">The fleet</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {vehicles.map((v) => (
            <Link
              key={v.slug}
              href={`/fleet/${v.slug}`}
              className="group flex flex-col rounded-2xl border border-line bg-paper p-6 transition-colors hover:border-lago"
            >
              <h3 className="font-display text-2xl font-semibold text-pine">{v.name}</h3>
              <p className="mt-1 text-sm text-ink/70">{v.tagline}</p>
              <dl className="mt-5 flex gap-6 text-sm">
                <div>
                  <dt className="text-ink/55">Passengers</dt>
                  <dd className="font-medium">{v.seats}</dd>
                </div>
                <div>
                  <dt className="text-ink/55">Luggage</dt>
                  <dd className="font-medium">{v.luggage} bags</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs text-ink/55">{v.examples.join(" · ")}</p>
              <span className="mt-5 text-sm font-medium text-lago group-hover:underline">
                About this class
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
