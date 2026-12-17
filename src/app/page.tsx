import Link from "next/link";
import { Header } from "../components/navigation/header";
import { Footer } from "../components/navigation/footer";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { StatusBadge } from "../components/ui/status-badge";

const highlights = [
  {
    title: "Executive Rooms",
    description: "242–250 sq. ft. rooms with Queen/King or Twin beds, up to ₹4,200/night.",
    link: "/rooms",
  },
  {
    title: "Grand Suites",
    description: "408 sq. ft. suites with King bed, living area, up to ₹6,300/night.",
    link: "/rooms",
  },
  {
    title: "Dining & Bar",
    description: "Kannappa Restaurant, Palm Tree rooftop, and Cedar House Lounge Bar.",
    link: "/dining",
  },
  {
    title: "Banquet Halls",
    description: "Lotus, Tulip, and Arcadia halls for weddings and events.",
    link: "/events",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-tight focus:bg-background focus:px-4 focus:py-2 focus:font-semibold focus:ring-2 focus:ring-ring"
        >
          Skip to main content
        </a>

        <section className="relative px-4 py-12">
          <div className="relative overflow-hidden rounded-tight border border-input bg-muted/50">
            <div className="absolute inset-0">
              <img
                src="/placeholder.svg"
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="relative z-10 max-w-7xl mx-auto grid max-w-2xl md:grid-cols-2 md:gap-8 md:py-24 lg:py-32">
              <div className="mt-16 md:mt-24 lg:mt-0 md:max-w-xl lg:w-fit">
                <h1 className="text-4xl font-bold tracking-tight text-primary">
                  Welcome to Grand Gardenia
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                  A premier 3-star business and leisure hotel in Tiruchirappalli,
                  Tamil Nadu. Comfortable stays, thoughtful service, and a
                  convenient location near Trichy Airport and Railway Station.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/rooms"
                    className="inline-flex items-center justify-center rounded-tight border border-input bg-background px-6 py-3 text-sm font-medium shadow-sm hover:bg-accent/50"
                  >
                    Explore Rooms
                  </Link>
                  <Button
                    asChild
                    className="mt-3 sm:mt-0"
                  >
                    <Link href="/booking">Submit an enquiry</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {highlights.map((item) => (
                <Card key={item.title} className="group">
                  <div className="aspect-square overflow-hidden rounded-tight border border-input bg-muted">
                    <img
                      src="/placeholder.svg"
                      alt=""
                      className="h-full w-full object-cover group-hover:opacity-90 transition-opacity"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-4 flex flex-col gap-1">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <Link
                    href={item.link}
                    className="mt-auto text-sm font-medium text-accent hover:underline"
                  >
                    View
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-12 bg-accent/10">
          <div className="max-w-7xl mx-auto rounded-tight border border-input p-8">
            <p className="text-lg text-muted-foreground">
              Ready to plan your stay? Submit a booking enquiry and our team
              will respond to your request.
            </p>
            <div className="mt-6 flex justify-center">
              <Button asChild>
                <Link href="/booking">Submit an enquiry</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="px-4 py-12">
          <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-2 items-center">
            <div>
              <h3 className="text-lg font-semibold">Contact Us</h3>
              <p className="text-sm text-muted-foreground">
                Reservations: +91 95856 44000 |
                reservations@grandgardenia.com
              </p>
              <Link
                href="/contact"
                className="mt-2 text-sm font-medium text-accent hover:underline"
              >
                View contact details
              </Link>
            </div>
            <div className="rounded-tight border border-input bg-muted h-48">
              <img
                src="/placeholder.svg"
                alt=""
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
