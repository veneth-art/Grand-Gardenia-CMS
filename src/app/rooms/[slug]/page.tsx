import Link from "next/link";
import { Header } from "../../../components/navigation/header";
import { Footer } from "../../../components/navigation/footer";
import { Card } from "../../../components/ui/card";
import { Button } from "../../../components/ui/button";
import { StatusBadge } from "../../../components/ui/status-badge";

export default function RoomDetail() {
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

        <nav className="mb-6">
          <ol className="flex items-center gap-2 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-accent transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/rooms" className="hover:text-accent transition-colors">
                Rooms
              </Link>
            </li>
            <li className="text-primary">SAMPLE DETAIL NAME</li>
          </ol>
        </nav>

        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-primary mb-6">SAMPLE DETAIL NAME</h1>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Card className="aspect-[4/5] overflow-hidden rounded-tight border border-input bg-muted">
                <img
                  src="/placeholder.svg"
                  alt=""
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </Card>
              <div className="mt-4 flex gap-2">
                <img
                  src="/placeholder.svg"
                  alt=""
                  className="w-12 h-12 rounded-tight border border-input object-cover"
                  loading="lazy"
                />
                <img
                  src="/placeholder.svg"
                  alt=""
                  className="w-12 h-12 rounded-tight border border-input object-cover"
                  loading="lazy"
                />
                <img
                  src="/placeholder.svg"
                  alt=""
                  className="w-12 h-12 rounded-tight border border-input object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="mb-6">
                <h2 className="text-lg font-semibold mb-2">SAMPLE summary / key facts</h2>
                <p className="text-muted-foreground text-sm">
                  (fields depend on content type - details pending OQ-10)
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-sm font-semibold mb-3">SAMPLE detail content</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  SAMPLE description, features, terms — owner-approved content required.
                </p>
              </div>

              <div className="flex gap-3">
                <Button asChild className="flex-1">
                  <Link href="/booking">Submit an enquiry</Link>
                </Button>
                <Button variant="outline" asChild className="flex-1">
                  <Link href="/rooms">Back to parent page</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
