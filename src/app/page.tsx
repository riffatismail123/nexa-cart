'use client';

import { motion } from 'framer-motion';
import { FaLaptop, FaKeyboard, FaMouse } from 'react-icons/fa';

export default function Home() {
  return (
    <section className="relative min-h-screen p-10">
      {/* Hero Image */}
      <img
        src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-10 w-full h-full object-cover opacity-20"
      />

      {/* Hero Content */}
      <div className="max-w-4xl mx-auto text-center mt-20">
        <h1 className="text-6xl font-extrabold mb-6 text-white">
          NexaCart 
        </h1>
        <p className="text-xl text-indigo-300 mb-6">
          Premium IT Products E-commerce Store — Stylish, fast, and intelligent.
        </p>
        <a
          href="/products"
          className="bg-indigo-500 hover:bg-indigo-600 text-white py-3 px-8 rounded-2xl text-lg transition"
        >
          Shop Now
        </a>
      </div>

      {/* Floating Icons */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
        className="absolute top-40 left-10 text-indigo-400 text-6xl float"
      >
        <FaLaptop />
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute top-60 right-20 text-fuchsia-400 text-5xl float"
      >
        <FaKeyboard />
      </motion.div>
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
        className="absolute bottom-40 left-1/2 text-cyan-400 text-6xl float"
      >
        <FaMouse />
      </motion.div>
    </section>
  );
}
