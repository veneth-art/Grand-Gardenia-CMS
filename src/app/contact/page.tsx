import Link from "next/link";
import { Header } from "../../components/navigation/header";
import { Footer } from "../../components/navigation/footer";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

export default function Contact() {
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
          <h1 className="text-2xl font-bold text-primary mb-4">Contact</h1>
          <p className="text-muted-foreground mb-8">
            Have a question or need help planning your stay? Get in touch with
            our reservations team using the details below or submit a booking
            enquiry.
          </p>

          <div className="grid gap-8 md:grid-cols-2">
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-4">Contact Details</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li>
                    <strong>Address:</strong>
                    Grand Gardenia, Junction, 22-25, Chennai–Theni Hwy,
                    Mannarpuram, Sangillyandapuram, Tiruchirappalli,
                    Tamil Nadu 620020, India
                  </li>
                  <li>
                    <strong>Mobile / Reservations:</strong>
                    +91 95856 44000 | +91 95856 77000 | +91 95856 55000
                  </li>
                  <li>
                    <strong>Landline:</strong> +91 431 404 5000
                  </li>
                  <li>
                    <strong>Email:</strong>
                    reservations@grandgardenia.com
                  </li>
                  <li>
                    <strong>Website:</strong>
                    https://www.grandgardenia.com/
                  </li>
                </ul>
              </div>
            </Card>

            <Card>
              <div className="h-64 rounded-tight border border-input bg-muted">
                <img
                  src="/placeholder.svg"
                  alt=""
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-muted-foreground">
                  Map integration pending service configuration.
                </p>
              </div>
            </Card>
          </div>

          <div className="mt-12">
            <h3 className="text-lg font-semibold mb-4">
              Submit a Booking Enquiry
            </h3>
            <div className="rounded-tight border border-input bg-muted p-6 text-center">
              <p className="text-sm text-muted-foreground">
                Use our booking enquiry form to request information about your
                stay. This is an enquiry only — no payment is taken online.
              </p>
              <Button asChild className="mt-4">
                <Link href="/booking">Submit an enquiry</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
