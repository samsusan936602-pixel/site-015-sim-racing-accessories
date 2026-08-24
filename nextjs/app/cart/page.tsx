'use client';

import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, Lock } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart';
import { formatPrice } from '@/lib/format';

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore();
  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal >= 75 || subtotal === 0 ? 0 : 6.99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center gap-4">
        <ShoppingBag className="w-16 h-16 text-[var(--text-dim)]" />
        <h1 className="font-[var(--display-font)] text-2xl text-[var(--text)]">Your cart is empty</h1>
        <Link href="/shop" className="btn-brand px-8 py-4 text-sm">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)] mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-3">
          {items.map(item => (
            <div key={item.variantId} className="flex gap-4 bg-[var(--surface)] border border-[var(--border)] p-4">
              <Link href={`/product/${item.productId}`} className="w-24 h-24 bg-[var(--surface-light)] flex-shrink-0 overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </Link>
              <div className="flex-1">
                <Link href={`/product/${item.productId}`}>
                  <h3 className="text-sm text-[var(--text)] font-[var(--body-font)] font-medium hover:text-[var(--accent)] transition-colors">{item.title}</h3>
                </Link>
                <p className="text-xs text-[var(--text-dim)] mt-0.5">{item.variantTitle}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-[var(--border)]">
                    <button onClick={() => updateQuantity(item.variantId, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)]">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-10 text-center text-sm text-[var(--text)]">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.variantId, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent)]">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <span className="font-[var(--display-font)] text-base text-[var(--accent)]">{formatPrice(item.price * item.quantity)}</span>
                </div>
              </div>
              <button onClick={() => removeItem(item.variantId)} className="text-[var(--text-dim)] hover:text-[var(--danger)] transition-colors self-start" aria-label="Remove">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="bg-[var(--surface)] border border-[var(--border)] p-6 h-fit">
          <h2 className="font-[var(--display-font)] text-sm uppercase tracking-widest text-[var(--text)] mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm font-[var(--body-font)]">
            <div className="flex justify-between text-[var(--text-secondary)]">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[var(--text-secondary)]">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
            </div>
            <div className="border-t border-[var(--border)] pt-2 mt-2 flex justify-between">
              <span className="text-[var(--text)] font-medium">Total</span>
              <span className="font-[var(--display-font)] text-lg text-[var(--accent)]">{formatPrice(total)}</span>
            </div>
          </div>
          <Link href="/checkout" className="btn-brand w-full px-6 py-3 text-sm mt-6 flex items-center justify-center gap-2">
            <Lock className="w-4 h-4" /> Checkout
          </Link>
          <Link href="/shop" className="block text-center text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] mt-3">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
