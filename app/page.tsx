"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Visual stories<br />through design
        </h1>

        <p className="text-neutral-400 text-lg mb-10">
          I’m a graphic designer crafting brands, visuals, and
          digital experiences that feel intentional and bold.
        </p>

        <a
          href="/work"
          className="inline-block border border-neutral-700 px-6 py-3 rounded-full hover:bg-neutral-100 hover:text-neutral-950 transition"
        >
          View Work →
        </a>
      </motion.div>
    </main>
  );
}
