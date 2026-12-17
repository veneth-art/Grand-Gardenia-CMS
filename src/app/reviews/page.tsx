import Link from "next/link";
import { Header } from "../../components/navigation/header";
import { Footer } from "../../components/navigation/footer";
import { Card } from "../../components/ui/card";

const reviews = [
  { text: "SAMPLE REVIEW TEXT", name: "SAMPLE NAME" },
  { text: "SAMPLE REVIEW TEXT", name: "SAMPLE NAME" },
];

export default function Reviews() {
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
          <h1 className="text-2xl font-bold text-primary mb-4">Reviews</h1>
          <p className="text-muted-foreground mb-8">
            SAMPLE introduction (owner copy required)
          </p>

          <div className="space-y-4">
            {reviews.map((review, i) => (
              <Card key={i}>
                <div className="p-6">
                  <p className="text-lg text-muted-foreground">
                    "SAMPLE REVIEW TEXT"
                  </p>
                  <p className="mt-2 text-right text-sm font-medium text-primary">
                    - {review.name}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-8 p-4 rounded-tight border border-input bg-muted text-center">
            <p className="text-sm text-muted-foreground">
              Source / attribution note (only if approved)
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
