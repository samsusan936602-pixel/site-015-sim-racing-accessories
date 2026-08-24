import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { PaymentIcons } from '@/components/ui/PaymentIcons';

export function Footer() {
  return (
    <footer className="bg-[var(--surface)] border-t border-[var(--border)] mt-20">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <h3 className="font-[var(--display-font)] font-bold text-xl text-[var(--text)] mb-3">
              APEX<span className="text-[var(--accent)]">RIG</span>
            </h3>
            <p className="text-[var(--text-secondary)] text-sm font-[var(--body-font)] mb-4 max-w-xs">
              {siteConfig.description}
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                <MapPin className="w-4 h-4 text-[var(--accent)]" />
                <span>{siteConfig.address.line1}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</span>
              </div>
              <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                <Phone className="w-4 h-4 text-[var(--accent)]" />
                <span>{siteConfig.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                <Mail className="w-4 h-4 text-[var(--accent)]" />
                <span>{siteConfig.email}</span>
              </div>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-[var(--display-font)] text-xs uppercase tracking-widest text-[var(--text)] mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/shop" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">All Products</Link></li>
              <li><Link href="/shop?cat=wheel-stand-accs" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Wheel Stands</Link></li>
              <li><Link href="/shop?cat=pedal-accessories" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Pedals</Link></li>
              <li><Link href="/shop?cat=cockpit-organizers" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Cockpit</Link></li>
              <li><Link href="/shop?cat=rig-protection" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Protection</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-[var(--display-font)] text-xs uppercase tracking-widest text-[var(--text)] mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Contact</Link></li>
              <li><Link href="/faq" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">FAQ</Link></li>
              <li><Link href="/shipping" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Shipping</Link></li>
              <li><Link href="/returns" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Returns</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-[var(--display-font)] text-xs uppercase tracking-widest text-[var(--text)] mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/terms" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Terms</Link></li>
              <li><Link href="/privacy" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Privacy</Link></li>
              <li><Link href="/refund" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Refund Policy</Link></li>
              <li><Link href="/warranty" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Warranty</Link></li>
              <li><Link href="/accessibility" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Accessibility</Link></li>
              <li><Link href="/cookie-policy" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Cookie Policy</Link></li>
              <li><Link href="/prop65" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">Prop 65</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <PaymentIcons />
          </div>
          <div className="flex items-center gap-4 text-xs text-[var(--text-dim)]">
            <Link href="/privacy" className="hover:text-[var(--accent)] transition-colors">Do Not Sell My Info</Link>
            <Link href="/prop65" className="hover:text-[var(--accent)] transition-colors">Prop 65</Link>
            <Link href="/cookie-policy" className="hover:text-[var(--accent)] transition-colors">Cookies</Link>
            <Link href="/accessibility" className="hover:text-[var(--accent)] transition-colors">Accessibility</Link>
          </div>
        </div>

        <p className="mt-6 text-xs text-[var(--text-dim)] text-center">
          (c) {new Date().getFullYear()} {siteConfig.legal.entityName}. All rights reserved. {siteConfig.address.line1}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}.
        </p>
      </div>
    </footer>
  );
}
