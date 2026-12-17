import Link from "next/link";
import { Header } from "../../components/navigation/header";
import { Footer } from "../../components/navigation/footer";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

const rooms = [
  {
    name: "Standard Room",
    description: "Comfortable accommodation with essential amenities.",
    occupancy: "Up to 2 guests",
    priceBasis: "Rates available on enquiry",
  },
  {
    name: "Deluxe Room",
    description: "Spacious room with upgraded amenities and views.",
    occupancy: "Up to 2 guests",
    priceBasis: "Rates available on enquiry",
  },
  {
    name: "Suite",
    description: "Premium accommodation with separate living area.",
    occupancy: "Up to 4 guests",
    priceBasis: "Rates available on enquiry",
  },
];

export default function Rooms() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="px-4 py-8">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-tight focus:bg-background focus:px-4 focus:py-2 focus:font-semibold focus:ring-2 focus:ring-ring"
        >
          Skip to main content
        </a>

        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-primary mb-4">Rooms</h1>
          <p className="text-muted-foreground mb-8">
            Choose from our range of comfortable accommodations, each designed
            with your comfort in mind. All room rates are available on enquiry.
          </p>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => (
              <Card key={room.name}>
                <div className="aspect-square overflow-hidden rounded-tight border border-input bg-muted">
                  <img
                    src="/placeholder.svg"
                    alt=""
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  <h3 className="text-lg font-semibold">{room.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {room.description}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {room.occupancy}
                  </p>
                  <p className="text-sm font-medium text-primary">
                    {room.priceBasis}
                  </p>
                  <Button asChild className="w-full">
                    <Link href="/booking">Enquire about this room</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Button asChild variant="outline">
              <Link href="/booking">Enquire about a stay</Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
