import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "LAGO — Private transfers between Milan and the lakes",
    template: "%s · LAGO",
  },
  description:
    "Fixed-price chauffeured transfers between Milan airports, Lake Como and the Alps. Flight tracking, meet & greet, no surge pricing.",
};

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line/60 bg-mist/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="font-display text-xl font-semibold tracking-wide text-pine">
          LAGO
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/#routes" className="hidden text-ink/70 hover:text-ink sm:block">
            Routes
          </Link>
          <Link href="/#fleet" className="hidden text-ink/70 hover:text-ink sm:block">
            Fleet
          </Link>
          <Link
            href="/book"
            className="rounded-full bg-pine px-5 py-2 font-medium text-paper transition-colors hover:bg-lago-deep"
          >
            Book a transfer
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-24 bg-pine text-paper/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-10 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display text-lg text-paper">LAGO</p>
        <p>
          Portfolio demo — a booking flow built with Next.js, TypeScript and Zustand. No real rides,
          no real charges.
        </p>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600&family=Fraunces:opsz,wght@9..144,500;9..144,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
