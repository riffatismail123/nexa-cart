'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (email === 'admin@nexa.com' && password === '1234') {
      localStorage.setItem('isAdmin', 'true');
      router.push('/admin/dashboard');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-600 via-zinc-600 to-indigo-950 text-white">
      <div className="bg-zinc-900/80 backdrop-blur p-10 rounded-3xl w-95 shadow-2xl">
        <h1 className="text-3xl font-extrabold mb-6 text-center">
          Admin Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full mb-4 p-3 rounded-xl bg-zinc-800 outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full mb-4 p-3 rounded-xl bg-zinc-800 outline-none"
        />

        {error && <p className="text-red-400 mb-3">{error}</p>}

        <button
          onClick={handleLogin}
          className="w-full bg-indigo-600 py-3 rounded-xl hover:bg-indigo-700 transition"
        >
          Login
        </button>

        <p className="text-sm text-gray-400 mt-4 text-center">
          admin@nexa.com / 1234
        </p>
      </div>
    </div>
  );
}
