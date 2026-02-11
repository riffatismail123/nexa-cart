'use client';

import { useStore } from '@/context/StoreContext';
import { v4 as uuid } from 'uuid';

export default function Dashboard() {
  const { products, addProduct, deleteProduct } = useStore();

  return (
    <section className="p-14 bg-zinc-950 min-h-screen text-white">
      <h1 className="text-4xl font-bold mb-10">Admin Dashboard</h1>

      <button
        onClick={() =>
          addProduct({
            id: uuid(),
            title: 'AI Laptop Pro',
            price: 2499,
            image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8'
          })
        }
        className="mb-10 bg-indigo-600 px-6 py-3 rounded-xl"
      >
        Add Sample Product
      </button>

      {products.map(p => (
        <div key={p.id} className="flex justify-between bg-zinc-900 p-4 rounded-xl mb-4">
          <span>{p.title}</span>
          <button onClick={() => deleteProduct(p.id)} className="text-red-400">
            Delete
          </button>
        </div>
      ))}
    </section>
  );
}
