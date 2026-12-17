import Link from "next/link";
import { Header } from "../../components/navigation/header";
import { Footer } from "../../components/navigation/footer";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

const events = [
  {
    name: "Meeting Room",
    description: "Flexible space for business meetings and workshops.",
  },
  {
    name: "Event Hall",
    description: "Large venue for celebrations and group gatherings.",
  },
];

export default function Events() {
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
          <h1 className="text-2xl font-bold text-primary mb-4">Events</h1>
          <p className="text-muted-foreground mb-8">
            Host your next gathering with us. We offer versatile event spaces
            suitable for business meetings, celebrations, and group occasions.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {events.map((event) => (
              <Card key={event.name}>
                <div className="aspect-square overflow-hidden rounded-tight border border-input bg-muted">
                  <img
                    src="/placeholder.svg"
                    alt=""
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  <h3 className="text-lg font-semibold">{event.name}</h3>
                  <p className="text-sm text-muted-foreground">{event.description}</p>
                  <Button asChild className="w-full">
                    <Link href="/booking">Plan your event</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Button asChild variant="outline">
              <Link href="/booking">Submit an event enquiry</Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
