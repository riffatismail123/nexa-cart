'use client';

import Link from 'next/link';
import { FaShoppingCart } from 'react-icons/fa';
import { useStore } from '@/context/StoreContext';

export default function Navbar() {
  const { cart } = useStore();

  return (
    <nav className="flex items-center justify-between px-10 py-5 backdrop-blur glass sticky top-0 z-20">
     <Link href="/" className="flex items-center gap-4">
  {/* LOGO IMAGE */}
  <img
    src="https://images.unsplash.com/photo-1581091012184-5c0c95f224ef?w=80&q=80"
    alt="NexaCart"
    className="h-14 w-14 object-cover rounded-full shadow-lg ring-2 ring-indigo-500"
  />

  {/* TEXT */}
  <div className="flex flex-col leading-tight">
    <span className="text-3xl font-bold text-white">NexaCart</span>
    <span className="text-2xl font-medium text-indigo-400">Riffat Ismail</span>
  </div>
</Link>

      <div className="flex items-center gap-8">
        <Link href="/" className="hover:text-indigo-400 transition">Home</Link>
        <Link href="/products" className="hover:text-indigo-400 transition">Products</Link>
        <Link href="/cart" className="relative hover:text-indigo-400 transition">
          <FaShoppingCart className="text-white text-2xl" />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cart.length}
            </span>
          )}
        </Link>
        <Link href="/admin" className="hover:text-indigo-400 transition">Admin</Link>
      </div>
    </nav>
  );
}
