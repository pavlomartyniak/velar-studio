"use client";

import { motion } from "framer-motion";

export default function HeroVisual() {
  return (
    <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] hidden lg:block">
      {/* Card 1 */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="absolute top-10 left-10 w-[260px] h-[160px] bg-[#111113] border border-[#2A2A2E] rounded-[16px] p-4 shadow-xl"
        style={{ transform: "rotate(-6deg)" }}
      >
        <div className="h-4 w-20 bg-[#2A2A2E] rounded mb-3" />
        <div className="h-3 w-full bg-[#2A2A2E] rounded mb-2" />
        <div className="h-3 w-2/3 bg-[#2A2A2E] rounded" />
      </motion.div>

      {/* Card 2 */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.6 }}
        className="absolute top-32 right-10 w-[280px] h-[180px] bg-[#111113] border border-[#2A2A2E] rounded-[16px] p-4 shadow-2xl"
        style={{ transform: "rotate(4deg)" }}
      >
        <div className="h-4 w-24 bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] rounded mb-3" />
        <div className="h-3 w-full bg-[#2A2A2E] rounded mb-2" />
        <div className="h-3 w-3/4 bg-[#2A2A2E] rounded" />
      </motion.div>

      {/* Card 3 */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="absolute bottom-10 left-1/3 w-[240px] h-[150px] bg-[#111113] border border-[#2A2A2E] rounded-[16px] p-4 shadow-xl"
        style={{ transform: "rotate(-2deg)" }}
      >
        <div className="h-4 w-16 bg-[#2A2A2E] rounded mb-3" />
        <div className="h-3 w-full bg-[#2A2A2E] rounded mb-2" />
        <div className="h-3 w-1/2 bg-[#2A2A2E] rounded" />
      </motion.div>

      {/* floating animation */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute inset-0"
      />
    </div>
  );
}
