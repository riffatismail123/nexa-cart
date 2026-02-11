'use client';

import { useStore } from '@/context/StoreContext';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types/product';

export default function ProductsPage() {
  const { products, addToCart } = useStore();

 const demoProducts = [
  {
    id: '1',
    title: 'High-End Laptop',
    price: 1599,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '2',
    title: 'Mechanical Keyboard',
    price: 249,
    image: 'https://images.unsplash.com/photo-1593642532400-2682810df593?auto=format&fit=crop&w=800&q=80',
  },
   {
    id: '3',
    title: 'Gaming Mouse',
    price: 99,
    image: '/gaming-mouse.jpg', // local image
  },
  {
    id: '4',
    title: '4K Monitor',
    price: 499,
    image: '/4kmonitor.webp', // local image
  },
  {
    id: '5',
    title: 'VR Headset',
    price: 399,
    image: '/hd.jpeg', // local image
  },
];


  const displayedProducts = products.length ? products : demoProducts;

  return (
    <section className="p-10 min-h-screen">
      <h1 className="text-5xl font-bold mb-10">All Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {displayedProducts.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={addToCart} />
        ))}
      </div>
    </section>
  );
}
