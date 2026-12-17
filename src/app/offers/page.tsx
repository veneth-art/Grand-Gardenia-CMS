import Link from "next/link";
import { Header } from "../../components/navigation/header";
import { Footer } from "../../components/navigation/footer";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

const offers = [
  {
    title: "Weekend Stay Package",
    validity: "Available on selected dates",
    priceBasis: "Rates available on enquiry",
    terms: "Subject to availability. Enquire for details.",
  },
  {
    title: "Extended Stay Offer",
    validity: "Available for stays of 3+ nights",
    priceBasis: "Rates available on enquiry",
    terms: "Subject to availability. Enquire for details.",
  },
];

export default function Offers() {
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
          <h1 className="text-2xl font-bold text-primary mb-4">Offers</h1>
          <p className="text-muted-foreground mb-8">
            Explore our current offers and packages. Book directly at
            grandgardenia.com for an extra 5% member discount, flexible payment
            options, and free cancellation up to 24 hours before check-in.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {offers.map((offer) => (
              <Card key={offer.title}>
                <div className="aspect-square overflow-hidden rounded-tight border border-input bg-muted">
                  <img
                    src="/placeholder.svg"
                    alt=""
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  <h3 className="text-lg font-semibold">{offer.title}</h3>
                  <p className="text-sm text-muted-foreground">{offer.validity}</p>
                  <p className="text-sm text-muted-foreground">{offer.priceBasis}</p>
                  <p className="text-xs text-muted-foreground">{offer.terms}</p>
                  <div className="mt-3 flex gap-2">
                    <Button asChild size="sm" className="flex-1">
                      <Link href="/booking">View offer</Link>
                    </Button>
                    <Button asChild size="sm" variant="outline" className="flex-1">
                      <Link href="/booking">Enquire about this offer</Link>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-8 p-4 rounded-tight border border-input bg-accent/50 text-center">
            <p className="text-sm text-muted-foreground">
              All offers are enquiries; no online purchase or payment.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
