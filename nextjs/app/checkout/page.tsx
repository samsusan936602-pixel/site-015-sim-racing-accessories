'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Lock, CreditCard, ChevronRight } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart';
import { useToast } from '@/components/ui/Toast';
import { formatPrice } from '@/lib/format';
import { PaymentIcons } from '@/components/ui/PaymentIcons';

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const { notify } = useToast();
  const [step, setStep] = useState(1);

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal >= 75 ? 0 : 6.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const [form, setForm] = useState({
    email: '', firstName: '', lastName: '', address: '', city: '', state: '', zip: '',
    cardName: '', cardNumber: '', cardExpiry: '', cardCvc: '',
  });

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
    const formatted = digits.replace(/(.{4})/g, '$1 ').trim();
    setForm({ ...form, cardNumber: formatted });
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
    const formatted = digits.length >= 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    setForm({ ...form, cardExpiry: formatted });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) { setStep(step + 1); return; }
    clearCart();
    notify('Order placed successfully!');
    setStep(4);
  };

  if (items.length === 0 && step !== 4) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center gap-4">
        <p className="text-[var(--text-secondary)] text-lg">Your cart is empty</p>
        <Link href="/shop" className="btn-brand px-8 py-4 text-sm">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)] mb-2">Checkout</h1>

      {/* Steps */}
      <div className="flex items-center gap-2 mb-8 text-xs font-[var(--display-font)] uppercase tracking-wider">
        {['Contact', 'Shipping', 'Payment'].map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <span className={`w-6 h-6 flex items-center justify-center border ${step > i + 1 ? 'border-[var(--success)] text-[var(--success)]' : step === i + 1 ? 'border-[var(--accent)] text-[var(--accent)]' : 'border-[var(--border)] text-[var(--text-dim)]'}`}>
              {step > i + 1 ? '✓' : i + 1}
            </span>
            <span className={step >= i + 1 ? 'text-[var(--text)]' : 'text-[var(--text-dim)]'}>{label}</span>
            {i < 2 && <ChevronRight className="w-3 h-3 text-[var(--text-dim)]" />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          {step === 4 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 border-2 border-[var(--success)] flex items-center justify-center mx-auto mb-4">
                <span className="text-[var(--success)] text-2xl">✓</span>
              </div>
              <h2 className="font-[var(--display-font)] text-xl text-[var(--text)] mb-2">Order Confirmed</h2>
              <p className="text-[var(--text-secondary)] text-sm">A confirmation email has been sent to {form.email || 'your email'}.</p>
              <Link href="/shop" className="btn-brand px-8 py-4 text-sm mt-6 inline-block">Continue Shopping</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {step === 1 && (
                <>
                  <h2 className="font-[var(--display-font)] text-sm uppercase tracking-widest text-[var(--accent)]">Contact Information</h2>
                  <input required type="email" placeholder="Email address" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="input-brand w-full px-4 py-3" />
                  <div className="grid grid-cols-2 gap-4">
                    <input required placeholder="First name" value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} className="input-brand px-4 py-3" />
                    <input required placeholder="Last name" value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} className="input-brand px-4 py-3" />
                  </div>
                </>
              )}
              {step === 2 && (
                <>
                  <h2 className="font-[var(--display-font)] text-sm uppercase tracking-widest text-[var(--accent)]">Shipping Address</h2>
                  <input required placeholder="Street address" value={form.address} onChange={e => setForm({...form, address: e.target.value})} className="input-brand w-full px-4 py-3" />
                  <div className="grid grid-cols-3 gap-4">
                    <input required placeholder="City" value={form.city} onChange={e => setForm({...form, city: e.target.value})} className="input-brand px-4 py-3" />
                    <input required placeholder="State" value={form.state} onChange={e => setForm({...form, state: e.target.value})} className="input-brand px-4 py-3" />
                    <input required placeholder="ZIP" value={form.zip} onChange={e => setForm({...form, zip: e.target.value})} className="input-brand px-4 py-3" />
                  </div>
                </>
              )}
              {step === 3 && (
                <>
                  <h2 className="font-[var(--display-font)] text-sm uppercase tracking-widest text-[var(--accent)]">Payment</h2>
                  <div className="flex items-center gap-2 mb-4 text-xs text-[var(--text-dim)]">
                    <Lock className="w-3 h-3" /> 256-bit SSL encrypted checkout
                  </div>
                  <input required placeholder="Cardholder name" value={form.cardName} onChange={e => setForm({...form, cardName: e.target.value})} className="input-brand w-full px-4 py-3" />
                  <div className="relative">
                    <input required placeholder="Card number" value={form.cardNumber} onChange={handleCardNumberChange} maxLength={19} className="input-brand w-full px-4 py-3 pr-12" />
                    <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-dim)]" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input required placeholder="MM/YY" value={form.cardExpiry} onChange={handleExpiryChange} maxLength={5} className="input-brand px-4 py-3" />
                    <input required placeholder="CVC" value={form.cardCvc} onChange={e => setForm({...form, cardCvc: e.target.value.replace(/\D/g, '').slice(0, 4)})} maxLength={4} className="input-brand px-4 py-3" />
                  </div>
                  <div className="pt-2"><PaymentIcons /></div>
                </>
              )}
              <div className="flex gap-2 pt-4">
                {step > 1 && <button type="button" onClick={() => setStep(step - 1)} className="btn-outline px-6 py-3 text-sm">Back</button>}
                <button type="submit" className="btn-brand flex-1 px-6 py-3 text-sm">
                  {step === 3 ? 'Place Order' : 'Continue'}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Summary */}
        <div className="bg-[var(--surface)] border border-[var(--border)] p-6 h-fit">
          <h2 className="font-[var(--display-font)] text-sm uppercase tracking-widest text-[var(--text)] mb-4">Order Summary</h2>
          <div className="space-y-2 max-h-48 overflow-y-auto mb-4">
            {items.map(item => (
              <div key={item.variantId} className="flex gap-2 text-sm">
                <img src={item.image} alt="" className="w-12 h-12 object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[var(--text)] font-[var(--body-font)] line-clamp-1 text-xs">{item.title}</p>
                  <p className="text-xs text-[var(--text-dim)]">{item.quantity} × {formatPrice(item.price)}</p>
                </div>
                <span className="text-[var(--accent)] text-sm font-[var(--display-font)]">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="space-y-1 text-sm font-[var(--body-font)] border-t border-[var(--border)] pt-3">
            <div className="flex justify-between text-[var(--text-secondary)]"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between text-[var(--text-secondary)]"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
            <div className="flex justify-between text-[var(--text-secondary)]"><span>Tax (est.)</span><span>{formatPrice(tax)}</span></div>
            <div className="border-t border-[var(--border)] pt-2 flex justify-between">
              <span className="text-[var(--text)] font-medium">Total</span>
              <span className="font-[var(--display-font)] text-lg text-[var(--accent)]">{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
