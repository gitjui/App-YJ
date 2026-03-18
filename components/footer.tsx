import Link from "next/link";
import Image from "next/image";
import { Shield } from "lucide-react";

const footerLinks = {
  product: [
    { label: "How It Works", href: "#how-it-works" },
    { label: "Safety", href: "#safety" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
  cities: [
    { label: "Hyderabad", href: "/cities/hyderabad" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image src="/logo.png" alt="yourjodi.com" width={40} height={40} className="rounded-full" />
              <span className="font-serif text-2xl font-bold">yourjodi.com</span>
            </Link>
            <p className="text-background/70 text-sm mb-6">
              The modern dating app for serious Indians seeking marriage and meaningful relationships.
            </p>
            <div className="flex items-center gap-2 text-sm text-background/70">
              <Shield className="w-4 h-4" />
              <span>100% Verified Profiles</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-background/70 hover:text-background transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} target={link.href.startsWith('/contact') ? '_blank' : undefined} rel={link.href.startsWith('/contact') ? 'noopener noreferrer' : undefined} className="text-background/70 hover:text-background transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} target={(link.href.startsWith('/privacy') || link.href.startsWith('/terms')) ? '_blank' : undefined} rel={(link.href.startsWith('/privacy') || link.href.startsWith('/terms')) ? 'noopener noreferrer' : undefined} className="text-background/70 hover:text-background transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Cities</h4>
            <ul className="space-y-3">
              {footerLinks.cities.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="inline-flex items-center gap-2 text-background/70 hover:text-background transition-colors text-sm">
                    <img src="/hyderabad.png" alt="Hyderabad" className="w-6 h-6 rounded object-cover border border-background/20" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-background/50">
            2024 yourjodi.com. All rights reserved.
          </div>
          <div className="text-sm text-background/50">
            Made with intention for serious relationships
          </div>
        </div>
      </div>
    </footer>
  );
}
