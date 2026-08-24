'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { X, Plus, Minus, Trash2, ShoppingBag, Lock } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart';
import { formatPrice } from '@/lib/format';

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity } = useCartStore();

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] bg-[var(--bg)]"
        >
          {/* Header */}
          <div className="h-14 flex items-center justify-between px-4 border-b border-[var(--border)] glass-dark">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[var(--accent)]" />
              <span className="font-[var(--display-font)] text-sm uppercase tracking-widest text-[var(--text)]">
                Cart ({items.length})
              </span>
            </div>
            <button onClick={closeCart} className="text-[var(--text)] hover:text-[var(--accent)]" aria-label="Close cart">
              <X className="w-6 h-6" />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[calc(100%-56px)] gap-4">
              <ShoppingBag className="w-16 h-16 text-[var(--text-dim)]" />
              <p className="text-[var(--text-secondary)] text-lg font-[var(--body-font)]">Your cart is empty</p>
              <Link href="/shop" onClick={closeCart} className="btn-brand px-6 py-3 text-sm">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="flex flex-col h-[calc(100%-56px)]">
              {/* Items */}
              <div className="flex-1 overflow-y-auto px-4 py-4">
                <div className="space-y-3">
                  {items.map((item) => (
                    <motion.div
                      key={item.variantId}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      className="flex gap-3 bg-[var(--surface)] border border-[var(--border)] p-3"
                    >
                      <div className="w-20 h-20 bg-[var(--surface-light)] flex-shrink-0">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm text-[var(--text)] font-[var(--body-font)] font-medium line-clamp-2">{item.title}</h4>
                        <p className="text-xs text-[var(--text-dim)] mt-0.5">{item.variantTitle}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                              className="w-6 h-6 flex items-center justify-center border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-sm text-[var(--text)]">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                              className="w-6 h-6 flex items-center justify-center border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-sm font-[var(--display-font)] text-[var(--accent)]">{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.variantId)}
                        className="text-[var(--text-dim)] hover:text-[var(--danger)] transition-colors self-start"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Bottom summary bar */}
              <div className="border-t border-[var(--border)] glass-dark px-4 py-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-secondary)] text-sm font-[var(--body-font)]">Subtotal</span>
                  <span className="font-[var(--display-font)] text-lg text-[var(--text)]">{formatPrice(subtotal)}</span>
                </div>
                <p className="text-xs text-[var(--text-dim)]">Shipping calculated at checkout</p>
                <div className="flex gap-2">
                  <Link href="/cart" onClick={closeCart} className="btn-outline flex-1 px-4 py-3 text-sm text-center">
                    View Cart
                  </Link>
                  <Link href="/checkout" onClick={closeCart} className="btn-brand flex-1 px-4 py-3 text-sm text-center flex items-center justify-center gap-2">
                    <Lock className="w-4 h-4" />
                    Checkout
                  </Link>
                </div>
                <button onClick={closeCart} className="w-full text-center text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors">
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
