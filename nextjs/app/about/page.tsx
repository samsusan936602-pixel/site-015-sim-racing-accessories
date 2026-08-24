import { siteConfig } from '@/config/site';

export const metadata = {
  title: 'About — Apex Rig Works',
  description: 'Learn about Apex Rig Works and our mission to help sim racers build the perfect rig.',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-[var(--display-font)] font-bold text-4xl text-[var(--text)] mb-6">About Apex Rig Works</h1>
      <div className="space-y-6 text-[var(--text-secondary)] font-[var(--body-font)] text-lg leading-relaxed">
        <p>
          Apex Rig Works started when a group of iRacing competitors got tired of overpriced, poorly-fitting rig accessories. We source directly from manufacturers who understand aluminum extrusion, T-slot profiles, and the exact tolerances sim racers need.
        </p>
        <p>
          Every product in our catalog fits real rig setups. We don&apos;t sell steering wheels or pedal sets — we sell the components that hold them, organize them, and keep your rig clean. From mounting plates to cable management, each item is selected for one purpose: helping you build the perfect racing rig.
        </p>
        <p>
          Based in New York, we ship nationwide and stand behind every product with a 7-day return policy and dedicated support from people who actually race. Whether you&apos;re running a Fanatec ClubSport on a wheel stand or a direct-drive setup on a full 4080 cockpit, we have the accessories to make your rig better.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card-brand p-6 text-center">
          <p className="font-[var(--display-font)] text-3xl font-bold text-[var(--accent)]">{siteConfig.returnsWindowDays}</p>
          <p className="text-xs text-[var(--text-dim)] uppercase tracking-wider mt-1">Day Returns</p>
        </div>
        <div className="card-brand p-6 text-center">
          <p className="font-[var(--display-font)] text-3xl font-bold text-[var(--accent)]">$75+</p>
          <p className="text-xs text-[var(--text-dim)] uppercase tracking-wider mt-1">Free Shipping</p>
        </div>
        <div className="card-brand p-6 text-center">
          <p className="font-[var(--display-font)] text-3xl font-bold text-[var(--accent)]">100%</p>
          <p className="text-xs text-[var(--text-dim)] uppercase tracking-wider mt-1">Real Products</p>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-[var(--border)]">
        <h2 className="font-[var(--display-font)] text-xl text-[var(--text)] mb-4">Contact</h2>
        <div className="space-y-1 text-sm text-[var(--text-secondary)]">
          <p>{siteConfig.address.line1}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
          <p>{siteConfig.phone}</p>
          <p>{siteConfig.email}</p>
        </div>
      </div>
    </div>
  );
}
