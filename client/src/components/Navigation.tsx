import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail } from "lucide-react";
import { SiFacebook, SiLinkedin, SiInstagram } from "react-icons/si";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Services", path: "/services" },
    { label: "About Us", path: "/about" },
    { label: "Case Studies", path: "/case-studies" },
    { label: "Resources", path: "/resources" },
    { label: "Careers", path: "/careers" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b">
      <div className="hidden md:block bg-primary text-primary-foreground py-2">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+1234567890" className="flex items-center gap-2 hover-elevate rounded px-2 py-1" data-testid="link-phone">
              <Phone className="w-3.5 h-3.5" />
              <span>+91 (123) 456-7890</span>
            </a>
            <a href="mailto:sales@oceansphere.in" className="flex items-center gap-2 hover-elevate rounded px-2 py-1" data-testid="link-email">
              <Mail className="w-3.5 h-3.5" />
              <span>sales@oceansphere.in</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover-elevate active-elevate-2 rounded p-1.5" data-testid="link-linkedin" aria-label="LinkedIn">
              <SiLinkedin className="w-4 h-4" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover-elevate active-elevate-2 rounded p-1.5" data-testid="link-instagram" aria-label="Instagram">
              <SiInstagram className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover-elevate active-elevate-2 rounded p-1.5" data-testid="link-facebook" aria-label="Facebook">
              <SiFacebook className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2" data-testid="link-home">
            <div className="font-serif text-2xl font-bold text-primary">OceanSphere</div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path} data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <span className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link href="/contact">
              <Button variant="outline" size="sm" data-testid="button-contact">Contact Us</Button>
            </Link>
            <Link href="/enquiry">
              <Button size="sm" data-testid="button-quote">Get Quote</Button>
            </Link>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-menu-toggle"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t bg-background">
          <nav className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path} onClick={() => setMobileMenuOpen(false)}>
                <span className="text-base font-medium text-foreground hover:text-primary" data-testid={`link-mobile-${link.label.toLowerCase().replace(/\s+/g, '-')}`}>
                  {link.label}
                </span>
              </Link>
            ))}
            <div className="flex flex-col gap-3 pt-4 border-t">
              <Link href="/contact">
                <Button variant="outline" className="w-full" data-testid="button-mobile-contact">Contact Us</Button>
              </Link>
              <Link href="/enquiry">
                <Button className="w-full" data-testid="button-mobile-quote">Get Quote</Button>
              </Link>
            </div>
            <div className="flex items-center gap-4 pt-4 border-t text-sm text-muted-foreground">
              <a href="tel:+1234567890" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>Call Us</span>
              </a>
              <a href="mailto:sales@oceansphere.in" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
