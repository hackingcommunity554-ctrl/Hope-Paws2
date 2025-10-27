import { Link } from "wouter";
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-lg">HP</span>
              </div>
              <span className="font-display font-bold text-xl">Hope Paws</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              A compassionate platform dedicated to ensuring animal welfare and road safety through community action and transparency.
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="rounded-full" data-testid="button-social-facebook">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full" data-testid="button-social-twitter">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full" data-testid="button-social-instagram">
                <Instagram className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-home">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-about">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/emergency" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-emergency">
                  Report Emergency
                </Link>
              </li>
              <li>
                <Link href="/donate" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-donate">
                  Donate
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/directory" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-directory">
                  Veterinary Directory
                </Link>
              </li>
              <li>
                <Link href="/emergency" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-emergency-service">
                  Emergency Reporting
                </Link>
              </li>
              <li>
                <Link href="/track" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-track">
                  Track Report
                </Link>
              </li>
              <li>
                <Link href="/volunteer" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-volunteer">
                  Volunteer
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-footer-contact">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Contact & Newsletter</h3>
            <div className="space-y-3 mb-4">
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span data-testid="text-emergency-phone">+91-XXXXXXXXXX</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span data-testid="text-email">contact@hopepaws.org</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span data-testid="text-address">India</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="text-sm"
                data-testid="input-newsletter-email"
              />
              <Button size="sm" data-testid="button-newsletter-subscribe">Subscribe</Button>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-primary fill-current" />
            <span>for animals</span>
          </div>
          <p className="text-sm text-muted-foreground" data-testid="text-copyright">
            © {new Date().getFullYear()} Hope Paws. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <span className="px-2 py-1 bg-accent/50 rounded-md text-xs font-medium" data-testid="badge-ngo">Registered NGO</span>
            <span className="px-2 py-1 bg-accent/50 rounded-md text-xs font-medium" data-testid="badge-tax">Tax Benefits</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
