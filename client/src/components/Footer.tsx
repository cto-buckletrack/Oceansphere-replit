import { Link } from "wouter";
import { Mail, Phone, MapPin } from "lucide-react";
import { SiFacebook, SiLinkedin, SiInstagram } from "react-icons/si";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/50 border-t">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="font-serif text-2xl font-bold text-primary mb-4">OceanSphere</div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Global shipping and logistics solutions with 26+ years of expertise in NVOCC operations, freight forwarding, and customized cargo handling.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover-elevate active-elevate-2 rounded p-2" data-testid="link-footer-linkedin" aria-label="LinkedIn">
                <SiLinkedin className="w-5 h-5 text-muted-foreground" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover-elevate active-elevate-2 rounded p-2" data-testid="link-footer-instagram" aria-label="Instagram">
                <SiInstagram className="w-5 h-5 text-muted-foreground" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover-elevate active-elevate-2 rounded p-2" data-testid="link-footer-facebook" aria-label="Facebook">
                <SiFacebook className="w-5 h-5 text-muted-foreground" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/services"><span className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-services">Services</span></Link></li>
              <li><Link href="/about"><span className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-about">About Us</span></Link></li>
              <li><Link href="/case-studies"><span className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-case-studies">Case Studies</span></Link></li>
              <li><Link href="/careers"><span className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-careers">Careers</span></Link></li>
              <li><Link href="/contact"><span className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-contact">Contact</span></Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-foreground mb-4">Our Services</h3>
            <ul className="space-y-3">
              <li><span className="text-muted-foreground">NVOCC & Freight Forwarding</span></li>
              <li><span className="text-muted-foreground">Multimodal Logistics</span></li>
              <li><span className="text-muted-foreground">Container Management</span></li>
              <li><span className="text-muted-foreground">Vessel Husbanding</span></li>
              <li><span className="text-muted-foreground">Supply Chain Solutions</span></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-foreground mb-4">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-muted-foreground">+91 (123) 456-7890</div>
                  <div className="text-muted-foreground text-sm">Landline: +91 (011) 2345-6789</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <a href="mailto:sales@oceansphere.in" className="text-muted-foreground hover:text-primary transition-colors">sales@oceansphere.in</a>
                  <div className="text-muted-foreground text-sm">feroz@oceansphere.in</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">Mumbai, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div>© {currentYear} OceanSphere. All rights reserved. Incorporated April 3rd, 2025.</div>
          <div className="flex items-center gap-6">
            <Link href="/privacy"><span className="hover:text-primary transition-colors" data-testid="link-privacy">Privacy Policy</span></Link>
            <Link href="/terms"><span className="hover:text-primary transition-colors" data-testid="link-terms">Terms of Service</span></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
