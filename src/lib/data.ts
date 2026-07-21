export interface TransferRoute {
  id: string;
  from: string;
  to: string;
  km: number;
  minutes: number;
  popular: boolean;
}

export interface VehicleClass {
  slug: string;
  name: string;
  tagline: string;
  seats: number;
  luggage: number;
  baseFare: number; // EUR
  perKm: number; // EUR per km
  examples: string[];
  features: string[];
}

export const routes: TransferRoute[] = [
  { id: "mxp-como", from: "Milan Malpensa (MXP)", to: "Lake Como", km: 41, minutes: 45, popular: true },
  { id: "mxp-milan", from: "Milan Malpensa (MXP)", to: "Milan City Centre", km: 52, minutes: 55, popular: true },
  { id: "lin-como", from: "Milan Linate (LIN)", to: "Lake Como", km: 62, minutes: 65, popular: false },
  { id: "mxp-bellagio", from: "Milan Malpensa (MXP)", to: "Bellagio", km: 72, minutes: 90, popular: true },
  { id: "milan-como", from: "Milan City Centre", to: "Lake Como", km: 50, minutes: 55, popular: false },
  { id: "como-lugano", from: "Lake Como", to: "Lugano (CH)", km: 32, minutes: 40, popular: false },
  { id: "mxp-stmoritz", from: "Milan Malpensa (MXP)", to: "St. Moritz (CH)", km: 178, minutes: 165, popular: true },
  { id: "bgy-como", from: "Bergamo (BGY)", to: "Lake Como", km: 88, minutes: 75, popular: false },
];

export const vehicles: VehicleClass[] = [
  {
    slug: "business",
    name: "Business Sedan",
    tagline: "The quiet standard for airport pickups",
    seats: 3,
    luggage: 2,
    baseFare: 40,
    perKm: 1.9,
    examples: ["Mercedes-Benz E-Class", "BMW 5 Series"],
    features: ["Meet & greet at arrivals", "Flight tracking", "Bottled water", "60 min free waiting"],
  },
  {
    slug: "first",
    name: "First Class",
    tagline: "For arrivals that set the tone",
    seats: 3,
    luggage: 2,
    baseFare: 70,
    perKm: 2.8,
    examples: ["Mercedes-Benz S-Class", "BMW 7 Series"],
    features: ["Senior chauffeur", "Meet & greet at arrivals", "Cabin water & press", "60 min free waiting"],
  },
  {
    slug: "van",
    name: "Luxury Van",
    tagline: "Families, crews and serious luggage",
    seats: 7,
    luggage: 8,
    baseFare: 60,
    perKm: 2.4,
    examples: ["Mercedes-Benz V-Class", "VW Multivan"],
    features: ["Up to 7 passengers", "Child seats on request", "Flight tracking", "60 min free waiting"],
  },
];

export function getRoute(id: string): TransferRoute | undefined {
  return routes.find((r) => r.id === id);
}

export function getVehicle(slug: string): VehicleClass | undefined {
  return vehicles.find((v) => v.slug === slug);
}
