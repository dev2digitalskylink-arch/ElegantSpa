import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/services", label: "Services" },
    { path: "/gallery", label: "Gallery" },
    { path: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => location === path;

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" data-testid="link-home">
            <a className="flex items-center gap-2 hover-elevate active-elevate-2 px-3 py-2 rounded-lg transition-all">
              <Sparkles className="w-6 h-6 text-primary" />
              <span className="text-xl font-display font-semibold text-foreground">
                Serene Beauty
              </span>
            </a>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <a
                  data-testid={`link-nav-${item.label.toLowerCase()}`}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all hover-elevate active-elevate-2 ${
                    isActive(item.path)
                      ? "bg-primary/10 text-primary"
                      : "text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/booking">
              <Button data-testid="button-book-appointment" className="rounded-full">
                Book Appointment
              </Button>
            </Link>
          </div>

          <button
            data-testid="button-menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover-elevate active-elevate-2"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t bg-background">
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <a
                  data-testid={`link-mobile-${item.label.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all hover-elevate active-elevate-2 ${
                    isActive(item.path)
                      ? "bg-primary/10 text-primary"
                      : "text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              </Link>
            ))}
            <Link href="/booking">
              <Button
                data-testid="button-mobile-book"
                onClick={() => setIsOpen(false)}
                className="w-full rounded-full"
              >
                Book Appointment
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
