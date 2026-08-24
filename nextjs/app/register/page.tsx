'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/lib/store/auth';
import { useToast } from '@/components/ui/Toast';

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const { notify } = useToast();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) { setError('Password must be at least 6 characters'); return; }
    if (password !== confirm) { setError('Passwords do not match'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name }),
      });
      const data = await res.json();
      if (data.error) { setError(data.error); return; }
      login(data.user);
      notify('Account created!');
      router.push('/account');
    } catch {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="font-[var(--display-font)] font-bold text-3xl text-[var(--text)] mb-2">Create Account</h1>
      <p className="text-sm text-[var(--text-secondary)] mb-8 font-[var(--body-font)]">Join the Apex Rig Works community</p>

      {error && <div className="bg-[var(--danger)]/10 border border-[var(--danger)] text-[var(--danger)] px-4 py-3 text-sm mb-4">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs text-[var(--text-dim)] uppercase tracking-wider font-[var(--display-font)] block mb-1">Name</label>
          <input type="text" required value={name} onChange={e => setName(e.target.value)} className="input-brand w-full px-4 py-3" />
        </div>
        <div>
          <label className="text-xs text-[var(--text-dim)] uppercase tracking-wider font-[var(--display-font)] block mb-1">Email</label>
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="input-brand w-full px-4 py-3" />
        </div>
        <div>
          <label className="text-xs text-[var(--text-dim)] uppercase tracking-wider font-[var(--display-font)] block mb-1">Password</label>
          <input type="password" required value={password} onChange={e => setPassword(e.target.value)} className="input-brand w-full px-4 py-3" />
        </div>
        <div>
          <label className="text-xs text-[var(--text-dim)] uppercase tracking-wider font-[var(--display-font)] block mb-1">Confirm Password</label>
          <input type="password" required value={confirm} onChange={e => setConfirm(e.target.value)} className="input-brand w-full px-4 py-3" />
        </div>
        <button type="submit" disabled={loading} className="btn-brand w-full px-6 py-3 text-sm">
          {loading ? 'Creating account...' : 'Create Account'}
        </button>
      </form>

      <p className="text-sm text-[var(--text-secondary)] text-center mt-6">
        Already have an account? <Link href="/login" className="text-[var(--accent)] hover:underline">Sign in</Link>
      </p>
    </div>
  );
}
