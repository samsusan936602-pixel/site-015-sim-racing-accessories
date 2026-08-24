'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  { cat: 'Orders', q: 'How long does shipping take?', a: 'Standard shipping takes 3-5 business days within the US. Express shipping (1-2 days) is available at checkout.' },
  { cat: 'Orders', q: 'Do you ship internationally?', a: 'Currently we only ship within the United States, including APO/FPO addresses.' },
  { cat: 'Orders', q: 'How can I track my order?', a: 'You will receive a tracking number via email once your order ships, typically within 1 business day.' },
  { cat: 'Products', q: 'Do you sell steering wheels or pedals?', a: 'No. We specialize in rig accessories only — mounting plates, cable management, organizers, and protection. This keeps us focused on the components that make your existing setup better.' },
  { cat: 'Products', q: 'Will these accessories fit my rig?', a: 'Each product lists compatibility in the specifications table. Most products use standard T-slot (4040 or 4080) profiles. If you are unsure, contact us with your rig model.' },
  { cat: 'Products', q: 'What materials are used?', a: 'Products are made from aluminum extrusion, steel, carbon fiber, or industrial-grade plastics depending on the component. Material is listed on each product page.' },
  { cat: 'Returns', q: 'What is your return policy?', a: 'We offer a 7-day return window from delivery. Items must be unused and in original packaging. See our Returns page for details.' },
  { cat: 'Returns', q: 'How do I get a return label?', a: 'Contact support with your order number. We will email you a return shipping label within 24 hours.' },
  { cat: 'Returns', q: 'Can I exchange an item?', a: 'Yes. If you need a different size or variant, contact us within 7 days to arrange an exchange.' },
  { cat: 'Shipping', q: 'Do you ship to PO Boxes?', a: 'Yes, we ship to PO Boxes and APO/FPO addresses via USPS.' },
  { cat: 'Shipping', q: 'Is free shipping available?', a: 'Free standard shipping is available on orders over $75 within the continental US.' },
  { cat: 'Shipping', q: 'Do you ship to Hawaii and Alaska?', a: 'Yes, but additional shipping fees may apply. The exact rate is calculated at checkout.' },
  { cat: 'Payment', q: 'What payment methods do you accept?', a: 'We accept Visa, Mastercard, American Express, Discover, PayPal, and Apple Pay.' },
  { cat: 'Payment', q: 'Is checkout secure?', a: 'Yes. Checkout is protected by 256-bit SSL encryption. We never store your card information.' },
  { cat: 'Account', q: 'Do I need an account to order?', a: 'No. You can check out as a guest. Creating an account lets you track orders and save addresses.' },
  { cat: 'Account', q: 'How do I reset my password?', a: 'Click "Sign In" then contact support for password reset assistance.' },
  { cat: 'Compatibility', q: 'Can I use these with Fanatec?', a: 'Yes. Many products are compatible with Fanatec wheel bases and pedals. Check the Compatibility spec on each product.' },
  { cat: 'Compatibility', q: 'Do you support Thrustmaster?', a: 'Yes. Products with Thrustmaster compatibility are marked in the specs table.' },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);
  const cats = [...new Set(FAQS.map(f => f.cat))];

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)] mb-2">Frequently Asked Questions</h1>
      <p className="text-sm text-[var(--text-secondary)] mb-8 font-[var(--body-font)]">{FAQS.length} questions across {cats.length} categories</p>

      <div className="space-y-6">
        {cats.map(cat => (
          <div key={cat}>
            <h2 className="font-[var(--display-font)] text-sm uppercase tracking-widest text-[var(--accent)] mb-3">{cat}</h2>
            <div className="space-y-2">
              {FAQS.map((faq, i) => {
                if (faq.cat !== cat) return null;
                return (
                  <div key={i} className="border border-[var(--border)] bg-[var(--surface)]">
                    <button
                      onClick={() => setOpen(open === i ? null : i)}
                      className="w-full flex items-center justify-between px-4 py-3 text-left"
                    >
                      <span className="text-sm text-[var(--text)] font-[var(--body-font)] font-medium">{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 text-[var(--text-dim)] transition-transform ${open === i ? 'rotate-180' : ''}`} />
                    </button>
                    {open === i && (
                      <div className="px-4 pb-3 text-sm text-[var(--text-secondary)] font-[var(--body-font)]">{faq.a}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
