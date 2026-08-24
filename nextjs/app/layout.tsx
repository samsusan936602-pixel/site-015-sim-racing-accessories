import type { Metadata } from 'next';
import { Orbitron, Barlow_Condensed } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { CookieBanner } from '@/components/layout/CookieBanner';
import { ToastProvider } from '@/components/ui/Toast';

const display = Orbitron({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-display',
  display: 'swap',
});

const body = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Apex Rig Works — Build Your Perfect Racing Rig',
  description: 'Premium sim racing accessories, rig components, and upgrades. Wheel stand accessories, pedal mods, cable management, cockpit organizers, and rig protection.',
  openGraph: {
    title: 'Apex Rig Works — Build Your Perfect Racing Rig',
    description: 'Premium sim racing accessories for every upgrade stage.',
    type: 'website',
    url: 'https://apexrigworks.com',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-[var(--bg)] text-[var(--text)] font-[var(--body-font)] antialiased">
        <ToastProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <CartDrawer />
          <CookieBanner />
        </ToastProvider>
      </body>
    </html>
  );
}
