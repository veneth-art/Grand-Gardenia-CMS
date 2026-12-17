import Link from "next/link";
import { Header } from "../../components/navigation/header";
import { Footer } from "../../components/navigation/footer";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

export default function About() {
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
          <h1 className="text-2xl font-bold text-primary mb-6">About Grand Gardenia</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Grand Gardenia is a premier 3-star business and leisure hotel in
            Tiruchirappalli, Tamil Nadu. Operated alongside the Hotel Kannappa
            hospitality group, we offer 38 air-conditioned rooms, 3 indoor
            banquet/conference halls, and 3 dining/lounge venues — designed for
            both business travellers and leisure guests.
          </p>

          <div className="grid gap-8 md:grid-cols-2 items-center">
            <Card className="aspect-square">
              <img
                src="/placeholder.svg"
                alt="Grand Gardenia hotel exterior"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </Card>
            <div>
              <h2 className="text-xl font-semibold">Our story</h2>
              <p className="mt-4 text-muted-foreground">
                Located at Junction, 22-25, Chennai–Theni Hwy, Mannarpuram,
                Sangillyandapuram, Tiruchirappalli, Tamil Nadu 620020, our
                hotel sits just 5 km from Tiruchirappalli International Airport
                (TRZ) and 1.5–2 km from Tiruchirappalli Junction Railway
                Station. Nearby attractions include Our Lady’s Cathedral, Rock
                Fort Temple, and Srirangam Temple.
              </p>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-lg font-semibold mb-4">Photo gallery</h3>
            <div className="flex gap-4 overflow-x-auto pb-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="shrink-0 aspect-square border-input">
                  <img
                    src="/placeholder.svg"
                    alt=""
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </Card>
              ))}
            </div>
          </div>

          <div className="mt-12 flex gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-tight border border-input px-6 py-3 text-sm font-medium hover:bg-accent/50"
            >
              Contact us
            </Link>
            <Button asChild>
              <Link href="/booking">Submit an enquiry</Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
