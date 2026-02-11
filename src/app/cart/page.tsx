'use client';

import { useStore } from '@/context/StoreContext';
import { motion } from 'framer-motion';
import { FaTrash, FaPlus, FaMinus, FaUpload } from 'react-icons/fa';
import { Product } from '@/types/product';
import { useEffect } from 'react';

export default function CartPage() {
  const { cart, removeFromCart, updateCartItem, addToCart } = useStore();

  // Add 1 local product if cart is empty
  useEffect(() => {
    if (cart.length === 0) {
      addToCart({
        id: '1',
        title: '4k-Monitor',
        price: 499,
        image: '/monitor.webp', // local image in public/images/products
        qty: 1,
      });
    }
  }, [cart, addToCart]);

  const total = cart.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);

  return (
    <section className="min-h-screen bg-zinc-950 text-white p-14">
      <h1 className="text-5xl font-bold mb-10">Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-400 text-xl">Your cart is empty.</p>
      ) : (
        <div className="space-y-6 max-w-3xl mx-auto">
          {cart.map((item: Product) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex gap-6 items-center bg-zinc-900 rounded-2xl p-5 shadow-lg hover:shadow-2xl transition relative"
            >
              {/* Product Image + Upload */}
              <div className="relative w-28 h-28 rounded-xl overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <label
                  className="absolute bottom-1 right-1 p-1 bg-indigo-500 rounded-full cursor-pointer hover:bg-indigo-600"
                  aria-label={`Upload new image for ${item.title}`}
                >
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        const fileUrl = URL.createObjectURL(e.target.files[0]);
                        updateCartItem(item.id, { image: fileUrl });
                      }
                    }}
                  />
                  <FaUpload className="text-white text-sm" />
                </label>
              </div>

              {/* Product Info */}
              <div className="flex-1">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-indigo-400">${item.price}</p>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() =>
                      updateCartItem(item.id, { qty: Math.max(1, (item.qty || 1) - 1) })
                    }
                    className="p-1 bg-gray-700 rounded hover:bg-gray-600"
                    aria-label={`Decrease quantity of ${item.title}`}
                  >
                    <FaMinus className="text-white text-sm" />
                  </button>
                  <span className="text-white">{item.qty || 1}</span>
                  <button
                    onClick={() =>
                      updateCartItem(item.id, { qty: (item.qty || 1) + 1 })
                    }
                    className="p-1 bg-gray-700 rounded hover:bg-gray-600"
                    aria-label={`Increase quantity of ${item.title}`}
                  >
                    <FaPlus className="text-white text-sm" />
                  </button>
                </div>
              </div>

              {/* Delete Button */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="p-2 bg-red-600 hover:bg-red-700 rounded-full"
                aria-label={`Remove ${item.title} from cart`}
              >
                <FaTrash className="text-white text-sm" />
              </button>
            </motion.div>
          ))}

          {/* Total */}
          <div className="mt-10 text-3xl font-bold text-right max-w-3xl mx-auto">
            Total: <span className="text-indigo-400">${total}</span>
          </div>
        </div>
      )}
    </section>
  );
}
