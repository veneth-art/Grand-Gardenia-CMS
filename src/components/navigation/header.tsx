"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/rooms", label: "Rooms" },
  { href: "/dining", label: "Dining" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/offers", label: "Offers" },
  { href: "/contact", label: "Contact" },
  { href: "/reviews", label: "Reviews" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-input bg-background/95 backdrop-blur">
      <div className="flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-1">
          <span className="text-xl font-bold tracking-tight">Grand Gardenia</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground hover:text-accent transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/booking"
            className="inline-flex items-center justify-center gap-2 rounded-tight border border-input bg-accent px-4 py-2 text-xs font-medium text-accent-foreground hover:bg-accent/90 transition-colors"
          >
            Submit an enquiry
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <button
            className="md:hidden inline-flex items-center justify-center rounded-tight p-2 text-muted-foreground hover:bg-accent/10"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <MobileDrawer onClose={() => setIsMenuOpen(false)} />
      )}
    </header>
  );
}

function MobileDrawer({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-input bg-background">
        <span className="font-semibold">Menu</span>
        <button
          onClick={onClose}
          className="rounded-tight p-2 text-muted-foreground hover:bg-accent/10"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-tight px-3 py-2 text-sm hover:bg-accent/50"
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="/booking"
          className="block rounded-tight border border-input bg-accent px-4 py-2 text-xs font-md text-accent-foreground text-center"
        >
          Submit an enquiry
        </Link>
      </nav>
    </div>
  );
}
