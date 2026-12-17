import Link from "next/link";
import { Header } from "../../components/navigation/header";
import { Footer } from "../../components/navigation/footer";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

const venues = [
  {
    name: "Kannappa Restaurant",
    cuisine: "100% Halal Chettinad cuisine, South Indian, North Indian, and Chinese",
    hours: "12:00 PM – 11:00 PM daily",
  },
  {
    name: "Palm Tree Rooftop Restaurant",
    cuisine: "Multi-cuisine dining with panoramic city views",
    hours: "Breakfast 7:00 AM – 10:00 AM; evening à la carte dinner",
  },
  {
    name: "Cedar House Lounge Bar",
    cuisine: "Beers, spirits, cocktails, and bar snacks",
    hours: "11:00 AM – 11:00 PM daily",
  },
];

export default function Dining() {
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
          <h1 className="text-2xl font-bold text-primary mb-4">Dining</h1>
          <p className="text-muted-foreground mb-8">
            Enjoy on-site dining across three venues — from authentic Chettinad
            cuisine at Kannappa Restaurant to rooftop dining at Palm Tree and
            evening drinks at Cedar House Lounge Bar. 24-hour room service is
            also available.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {venues.map((venue) => (
              <Card key={venue.name}>
                <div className="aspect-square overflow-hidden rounded-tight border border-input bg-muted">
                  <img
                    src="/placeholder.svg"
                    alt=""
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  <h3 className="text-lg font-semibold">{venue.name}</h3>
                  <p className="text-sm text-muted-foreground">{venue.cuisine}</p>
                  <p className="text-sm text-muted-foreground">{venue.hours}</p>
                  <Button asChild className="w-full">
                    <Link href="/contact">View venue</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Button asChild variant="outline">
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
