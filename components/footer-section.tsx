import { Utensils, Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail } from "lucide-react"
import Link from "next/link"

export function FooterSection() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                <Utensils className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">FoodDash</span>
            </Link>
            <p className="text-background/70 leading-relaxed">
              Delivering delicious meals to your doorstep. Fresh, fast, and always satisfying.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-background/70 transition-colors hover:text-primary">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-background/70 transition-colors hover:text-primary">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-background/70 transition-colors hover:text-primary">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link href="#" className="text-background/70 transition-colors hover:text-primary">
                <Youtube className="h-5 w-5" />
                <span className="sr-only">YouTube</span>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              {["Home", "Menu", "About Us", "Restaurants", "Pricing", "FAQs"].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-background/70 transition-colors hover:text-primary">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Support</h3>
            <ul className="space-y-2">
              {[
                "Help Center",
                "Partner With Us",
                "Ride With Us",
                "Privacy Policy",
                "Terms of Service",
                "Refund Policy",
              ].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-background/70 transition-colors hover:text-primary">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <span className="text-background/70">123 Food Street, Delivery City, FC 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-primary" />
                <span className="text-background/70">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-primary" />
                <span className="text-background/70">support@fooddash.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-background/10 pt-8 md:flex-row">
          <p className="text-sm text-background/60">&copy; {new Date().getFullYear()} FoodDash. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-background/60 transition-colors hover:text-primary">
              Privacy
            </Link>
            <Link href="#" className="text-sm text-background/60 transition-colors hover:text-primary">
              Terms
            </Link>
            <Link href="#" className="text-sm text-background/60 transition-colors hover:text-primary">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
