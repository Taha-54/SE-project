'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    try {
      const { token } = await api.auth.login(email, password);
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', token);
      }
      router.push('/hostels');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="uppercase text-3xl font-normal mb-6">Sign In</h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded border border-red-200">
            {error}
          </div>
        )}
        <div>
          <label className="block text-sm font-medium mb-2 uppercase">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border border-slate-200 rounded px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 uppercase">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border border-slate-200 rounded px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-primary-500 text-white py-3 uppercase font-medium hover:bg-primary-600 rounded"
        >
          Sign In
        </button>
      </form>
      <p className="mt-4 text-sm text-slate-600">
        Demo: student@hostelhero.pk / password123
      </p>
      <Link
        href="/register"
        className="text-primary-500 hover:text-primary-600 text-sm mt-2 block font-medium"
      >
        Don&apos;t have an account? Register
      </Link>
    </div>
  );
}
