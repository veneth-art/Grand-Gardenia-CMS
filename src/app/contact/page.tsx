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
            our team using the details below or submit a booking enquiry.
          </p>

          <div className="grid gap-8 md:grid-cols-2">
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-4">Contact details</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li>
                    <Link href="/contact" className="hover:text-accent transition-colors">
                      Visit our contact page for location details
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="hover:text-accent transition-colors">
                      Phone and email information
                    </Link>
                  </li>
                  <li>
                    Follow us for updates and announcements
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
              Submit a booking enquiry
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
