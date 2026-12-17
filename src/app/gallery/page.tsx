import Link from "next/link";
import { Header } from "../../components/navigation/header";
import { Footer } from "../../components/navigation/footer";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

const albums = [
  { name: "Guest Rooms" },
  { name: "Dining Areas" },
  { name: "Event Halls" },
  { name: "Property Exterior" },
];

export default function Gallery() {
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
          <h1 className="text-2xl font-bold text-primary mb-4">Gallery</h1>
          <p className="text-muted-foreground mb-8">
            Browse our photo gallery to see our guest rooms, dining areas,
            event halls, and property exterior.
          </p>

          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
            {albums.map((album) => (
              <Card key={album.name}>
                <div className="aspect-square overflow-hidden rounded-tight border border-input bg-muted">
                  <img
                    src="/placeholder.svg"
                    alt=""
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-2 flex justify-between">
                  <h3 className="text-sm font-medium">{album.name}</h3>
                  <Button size="sm" asChild>
                    <Link href="/gallery">View album</Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
