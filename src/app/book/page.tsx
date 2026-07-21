import type { Metadata } from "next";
import { BookingWizard } from "@/components/booking/wizard";

export const metadata: Metadata = {
  title: "Book a transfer",
  description: "Choose a route, pick a vehicle and confirm a fixed price in four short steps.",
};

interface PageProps {
  searchParams: Promise<{ route?: string }>;
}

export default async function BookPage({ searchParams }: PageProps) {
  const { route } = await searchParams;

  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <h1 className="sr-only">Book a transfer</h1>
      <BookingWizard preselectedRoute={route} />
    </div>
  );
}
