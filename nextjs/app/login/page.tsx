'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/lib/store/auth';
import { useToast } from '@/components/ui/Toast';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const { notify } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.error) { setError(data.error); return; }
      login(data.user);
      notify('Welcome back!');
      router.push('/account');
    } catch {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)] mb-2">Sign In</h1>
      <p className="text-sm text-[var(--text-secondary)] mb-8 font-[var(--body-font)]">Access your Apex Rig Works account</p>

      {error && <div className="bg-[var(--danger)]/10 border border-[var(--danger)] text-[var(--danger)] px-4 py-3 text-sm mb-4">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs text-[var(--text-dim)] uppercase tracking-wider font-[var(--display-font)] block mb-1">Email</label>
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="input-brand w-full px-4 py-3" />
        </div>
        <div>
          <label className="text-xs text-[var(--text-dim)] uppercase tracking-wider font-[var(--display-font)] block mb-1">Password</label>
          <input type="password" required value={password} onChange={e => setPassword(e.target.value)} className="input-brand w-full px-4 py-3" />
        </div>
        <button type="submit" disabled={loading} className="btn-brand w-full px-6 py-3 text-sm">
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <p className="text-sm text-[var(--text-secondary)] text-center mt-6">
        Don&apos;t have an account? <Link href="/register" className="text-[var(--accent)] hover:underline">Create one</Link>
      </p>
    </div>
  );
}
