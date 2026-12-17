import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-input bg-background">
      <div className="px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <h3 className="text-sm font-semibold">Pages</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {[
                  { href: "/", label: "Home" },
                  { href: "/about", label: "About" },
                  { href: "/rooms", label: "Rooms" },
                  { href: "/dining", label: "Dining" },
                  { href: "/events", label: "Events" },
                  { href: "/gallery", label: "Gallery" },
                  { href: "/offers", label: "Offers" },
                  { href: "/contact", label: "Contact" },
                  { href: "/booking", label: "Booking" },
                  { href: "/reviews", label: "Reviews" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-accent transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold">Contact</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/contact" className="hover:text-accent transition-colors">
                    Visit contact page for location
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-accent transition-colors">
                    Phone and email details
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold">Policies</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>Privacy</li>
                <li>Terms</li>
                <li>Accessibility information</li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold">Social</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>Follow us for updates</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-input pt-8 text-xs text-muted-foreground">
            (c) 2026 Grand Gardenia
          </div>
        </div>
      </div>
    </footer>
  );
}
