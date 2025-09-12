import { Link } from "wouter"
import { Badge } from "@/components/ui/badge"
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Linkedin } from "lucide-react"

export default function Footer() {
  const serviceAreas = [
    {
      area: "Rockingham County, NH",
      towns: ["Exeter", "Hampton", "Derry", "Salem", "Seabrook", "Portsmouth"]
    },
    {
      area: "Rowley, MA Area", 
      towns: ["Rowley", "Ipswich", "Newburyport", "Georgetown", "Groveland"]
    },
    {
      area: "Sarasota, FL Area",
      towns: ["Sarasota", "Bradenton", "Lakewood Ranch", "Osprey", "Venice"]
    }
  ]

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div>
              <h3 className="text-2xl font-bold mb-2">NextStep</h3>
              <p className="text-primary-foreground/80 leading-relaxed">
                Patient tech coaching for phones, computers, smart homes, and cybersecurity. 
                Your pace, not ours.
              </p>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-3 flex-shrink-0" />
                <a href="tel:+1-603-555-0123" className="hover:underline" data-testid="link-footer-phone">
                  (603) 555-0123
                </a>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-3 flex-shrink-0" />
                <a href="mailto:hello@nextsteptech.coach" className="hover:underline" data-testid="link-footer-email">
                  hello@nextsteptech.coach
                </a>
              </div>
              <div className="flex items-start">
                <Clock className="h-4 w-4 mr-3 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div>Mon-Fri: 9am-8pm</div>
                  <div>Sat: 10am-6pm</div>
                  <div>Sun: 12pm-5pm</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services" className="text-primary-foreground/80 hover:text-white transition-colors" data-testid="link-footer-services">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-primary-foreground/80 hover:text-white transition-colors" data-testid="link-footer-pricing">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/locations" className="text-primary-foreground/80 hover:text-white transition-colors" data-testid="link-footer-locations">
                  Service Areas
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-primary-foreground/80 hover:text-white transition-colors" data-testid="link-footer-about">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="text-primary-foreground/80 hover:text-white transition-colors" data-testid="link-footer-reviews">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-primary-foreground/80 hover:text-white transition-colors" data-testid="link-footer-blog">
                  Tech Tips Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Service Areas</h4>
            <div className="space-y-3">
              {serviceAreas.map((region, index) => (
                <div key={index}>
                  <div className="flex items-center mb-1">
                    <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
                    <span className="font-medium text-sm">{region.area}</span>
                  </div>
                  <div className="ml-6 text-xs text-primary-foreground/70">
                    {region.towns.join(" • ")}
                  </div>
                </div>
              ))}
              <Badge variant="secondary" className="mt-2 text-xs">
                + Nationwide Zoom Coaching
              </Badge>
            </div>
          </div>

          {/* Legal & Social */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Support & Legal</h4>
            <ul className="space-y-2 mb-6">
              <li>
                <Link href="/contact" className="text-primary-foreground/80 hover:text-white transition-colors" data-testid="link-footer-contact">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/legal" className="text-primary-foreground/80 hover:text-white transition-colors" data-testid="link-footer-legal">
                  Terms & Privacy
                </Link>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-white transition-colors" data-testid="link-footer-cancellation">
                  Cancellation Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-white transition-colors" data-testid="link-footer-refund">
                  Refund Policy
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div>
              <h5 className="font-medium mb-3">Follow Us</h5>
              <div className="flex space-x-3">
                <a href="#" className="text-primary-foreground/80 hover:text-white transition-colors" data-testid="link-social-facebook">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-primary-foreground/80 hover:text-white transition-colors" data-testid="link-social-twitter">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="text-primary-foreground/80 hover:text-white transition-colors" data-testid="link-social-linkedin">
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-primary-foreground/70">
            <div>
              © 2025 NextStep Tech Coaching. All rights reserved.
            </div>
            <div className="mt-2 md:mt-0 flex items-center space-x-1">
              <Badge variant="outline" className="border-primary-foreground/20 text-primary-foreground/70">
                Background Checked
              </Badge>
              <span>•</span>
              <Badge variant="outline" className="border-primary-foreground/20 text-primary-foreground/70">
                Insured & Bonded
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}