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
          <h1 className="text-2xl font-bold text-primary mb-6">About</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Grand Gardenia welcomes visitors with comfortable accommodations,
            attentive service, and a convenient setting. Our team is committed
            to making every stay pleasant and memorable.
          </p>

          <div className="grid gap-8 md:grid-cols-2 items-center">
            <Card className="aspect-square">
              <img
                src="/placeholder.svg"
                alt=""
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </Card>
            <div>
              <h2 className="text-xl font-semibold">Our story</h2>
              <p className="mt-4 text-muted-foreground">
                We opened our doors to provide a welcoming environment for
                travellers seeking quality accommodation. From thoughtful room
                design to friendly service, every detail is considered with our
                guests in mind.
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
