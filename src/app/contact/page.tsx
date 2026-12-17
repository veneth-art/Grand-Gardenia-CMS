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
            SAMPLE introduction (owner copy required)
          </p>

          <div className="grid gap-8 md:grid-cols-2">
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-4">Contact details</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li>Address: SAMPLE</li>
                  <li>Phone: SAMPLE</li>
                  <li>Email: SAMPLE</li>
                  <li>Social: SAMPLE</li>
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
                  Map placeholder - provider pending
                </p>
              </div>
            </Card>
          </div>

          <div className="mt-12">
            <h3 className="text-lg font-semibold mb-4">
              Contact / enquiry form area (scope pending)
            </h3>
            <div className="rounded-tight border border-input bg-muted p-6 text-center">
              <p className="text-sm text-muted-foreground">
                SAMPLE: Use the booking enquiry form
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
