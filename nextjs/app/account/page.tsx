'use client';

import Link from 'next/link';
import { User, Package, LogOut } from 'lucide-react';
import { useAuthStore } from '@/lib/store/auth';
import { useCartStore } from '@/lib/store/cart';

export default function AccountPage() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { items } = useCartStore();

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <User className="w-16 h-16 text-[var(--text-dim)] mx-auto mb-4" />
        <h1 className="font-[var(--display-font)] text-2xl text-[var(--text)] mb-2">Not Signed In</h1>
        <p className="text-[var(--text-secondary)] mb-6">Sign in to view your account</p>
        <Link href="/login" className="btn-brand px-8 py-4 text-sm">Sign In</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)] mb-2">My Account</h1>
      <p className="text-sm text-[var(--text-secondary)] mb-8 font-[var(--body-font)]">Welcome back, {user?.name}</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card-brand p-6">
          <User className="w-8 h-8 text-[var(--accent)] mb-3" />
          <h3 className="font-[var(--display-font)] text-sm uppercase tracking-wide text-[var(--text)] mb-1">Profile</h3>
          <p className="text-sm text-[var(--text-secondary)]">{user?.email}</p>
        </div>
        <div className="card-brand p-6">
          <Package className="w-8 h-8 text-[var(--accent)] mb-3" />
          <h3 className="font-[var(--display-font)] text-sm uppercase tracking-wide text-[var(--text)] mb-1">Cart Items</h3>
          <p className="text-sm text-[var(--text-secondary)]">{items.length} items in cart</p>
          <Link href="/cart" className="text-xs text-[var(--accent)] hover:underline mt-2 inline-block">View Cart</Link>
        </div>
        <div className="card-brand p-6">
          <LogOut className="w-8 h-8 text-[var(--accent)] mb-3" />
          <h3 className="font-[var(--display-font)] text-sm uppercase tracking-wide text-[var(--text)] mb-1">Sign Out</h3>
          <button onClick={logout} className="text-sm text-[var(--text-secondary)] hover:text-[var(--danger)] transition-colors">Click to sign out</button>
        </div>
      </div>
    </div>
  );
}
