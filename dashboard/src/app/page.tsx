

"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="relative bg-gradient-to-br from-black via-gray-900 to-gray-950 text-white">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-40">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-extrabold tracking-tight"
        >
          Welcome to <span className="text-cyan-400">GAAIUS</span> MEGACHAIN
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-lg max-w-2xl"
        >
          The world’s fastest blockchain & super-exchange. Trade, stake, mine, and build AI-driven dApps on the next-gen infrastructure.
        </motion.p>
        <div className="mt-8 flex gap-4">
          <Button size="lg" className="rounded-2xl px-8">
            Get Started
          </Button>
          <Button size="lg" variant="outline" className="rounded-2xl px-8">
            Learn More
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
        {[
          {
            title: "Blazing Speed",
            desc: "100M+ transactions per second with state sharding and zkRollups.",
          },
          {
            title: "AI Powered",
            desc: "Integrated AI compute marketplace with GPU/CPU mining and training.",
          },
          {
            title: "Cross-Chain",
            desc: "Native bridge and interoperability across all major blockchains.",
          },
        ].map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="bg-gray-900/60 p-8 rounded-2xl shadow-lg hover:shadow-cyan-500/20"
          >
            <h3 className="text-2xl font-bold text-cyan-400">{f.title}</h3>
            <p className="mt-4 text-gray-300">{f.desc}</p>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
