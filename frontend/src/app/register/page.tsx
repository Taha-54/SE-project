'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('STUDENT');
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    try {
      const { token } = await api.auth.register({
        email,
        password,
        fullName: fullName || undefined,
        role,
      });
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', token);
      }
      router.push('/hostels');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="uppercase text-3xl font-normal mb-6">Create an Account</h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded border border-red-200">
            {error}
          </div>
        )}
        <div>
          <label className="block text-sm font-medium mb-2 uppercase">Full Name</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full border border-slate-200 rounded px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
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
            minLength={6}
            className="w-full border border-slate-200 rounded px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 uppercase">I am a</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border border-slate-200 rounded px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="STUDENT">Student</option>
            <option value="OWNER">Hostel Owner</option>
            <option value="COOK">Home Cook</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full bg-primary-500 text-white py-3 uppercase font-medium hover:bg-primary-600 rounded"
        >
          Register
        </button>
      </form>
      <Link
        href="/login"
        className="text-primary-500 hover:text-primary-600 text-sm mt-4 block font-medium"
      >
        Already have an account? Sign In
      </Link>
    </div>
  );
}
