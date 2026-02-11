'use client';

import { Product } from '@/types/product';
import { motion } from 'framer-motion';
import { FaCartPlus } from 'react-icons/fa';

interface Props {
  product: Product;
  onAdd: (product: Product) => void;
}

export default function ProductCard({ product, onAdd }: Props) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-zinc-900 rounded-3xl overflow-hidden shadow-xl"
    >
      {/* IMAGE */}
       <img
  src={product.image}   // remove &w=800&q=80
  alt={product.title}
  className="h-56 w-full object-cover"
  loading="lazy"
/>


      {/* CONTENT */}
      <div className="p-6">
        <h3 className="text-2xl font-semibold text-white">
          {product.title}
        </h3>

        <p className="text-indigo-400 text-xl mt-1">
          ${product.price}
        </p>

        <button
          onClick={() => onAdd(product)}
          className="mt-4 w-full flex items-center justify-center gap-2 bg-indigo-600 py-3 rounded-xl hover:bg-indigo-700 transition"
        >
          <FaCartPlus />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}
