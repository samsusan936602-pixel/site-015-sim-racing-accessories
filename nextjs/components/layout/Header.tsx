'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, User, ShoppingBag, ChevronRight } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart';
import { useAuthStore } from '@/lib/store/auth';
import { navLinks, siteConfig } from '@/config/site';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const { items, toggleCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => { setMounted(true); }, []);

  const cartCount = mounted ? items.reduce((s, i) => s + i.quantity, 0) : 0;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-50 glass-dark border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          {/* Left: Menu button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="flex items-center gap-2 text-[var(--text)] hover:text-[var(--accent)] transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
            <span className="font-[var(--display-font)] text-xs uppercase tracking-widest hidden sm:block">Menu</span>
          </button>

          {/* Center: Logo */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2">
            <span className="font-[var(--display-font)] font-bold text-lg sm:text-xl tracking-tight text-[var(--text)]">
              APEX<span className="text-[var(--accent)]">RIG</span>
            </span>
          </Link>

          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <Link
              href={isAuthenticated ? '/account' : '/login'}
              className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
              aria-label="Account"
            >
              <User className="w-5 h-5" />
            </Link>
            <button
              onClick={toggleCart}
              className="relative text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
              aria-label={`Cart (${cartCount} items)`}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[var(--accent)] text-[var(--bg)] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search dropdown */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
              className="overflow-hidden border-t border-[var(--border)]"
            >
              <form onSubmit={handleSearch} className="max-w-7xl mx-auto px-4 py-3">
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search rig accessories..."
                  className="w-full bg-[var(--surface-light)] border border-[var(--border)] text-[var(--text)] px-4 py-2.5 text-sm font-[var(--body-font)] focus:outline-none focus:border-[var(--accent)] focus:shadow-[0_0_0_2px_var(--accent-glow)] transition-all"
                />
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Telemetry strip */}
        <div className="telemetry-strip max-w-7xl mx-auto px-4">
          <span><span className="telemetry-dot" />LIVE</span>
          <span>LAP <span className="value">01:23.456</span></span>
          <span className="hidden sm:flex">GEAR <span className="value">6</span></span>
          <span className="hidden sm:flex">SPEED <span className="value">187MPH</span></span>
          <span className="hidden md:flex">RPM <span className="value">8,200</span></span>
          <span className="hidden lg:flex">FREE SHIPPING OVER $75</span>
        </div>
      </div>

      {/* Spacer for fixed header */}
      <div className="h-[88px]" />

      {/* Full-screen menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-[var(--bg)]"
          >
            <div className="absolute top-0 left-0 right-0 h-14 flex items-center justify-between px-4 border-b border-[var(--border)]">
              <span className="font-[var(--display-font)] text-xs uppercase tracking-widest text-[var(--text-secondary)]">Navigation</span>
              <button onClick={() => setMenuOpen(false)} className="text-[var(--text)] hover:text-[var(--accent)]" aria-label="Close menu">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-col h-full pt-14 pb-8 px-4 max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2 mt-8">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, ease: [0.32, 0.72, 0, 1] }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center justify-between py-4 border-b border-[var(--border)] hover:border-[var(--accent)] transition-colors"
                    >
                      <span className="font-[var(--display-font)] text-lg sm:text-2xl font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                        {link.label}
                      </span>
                      <ChevronRight className="w-5 h-5 text-[var(--text-dim)] group-hover:text-[var(--accent)] group-hover:translate-x-1 transition-all" />
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto pt-8 border-t border-[var(--border)]">
                <p className="text-[var(--text-dim)] text-sm font-[var(--body-font)]">
                  {siteConfig.tagline}
                </p>
                <p className="text-[var(--text-dim)] text-xs mt-1">
                  {siteConfig.email} | {siteConfig.phone}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
