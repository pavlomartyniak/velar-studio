"use client";

import { motion } from "framer-motion";

interface Props {
  data: {
    quote: string;
    author: string;
    company: string;
  };
  index: number;
}

export default function TestimonialCard({ data, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group bg-[#111113] border border-[#1A1A1D] rounded-[20px] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* quote */}
      <p className="text-white text-[16px] leading-relaxed">“{data.quote}”</p>

      {/* author */}
      <div className="mt-6 text-sm text-[#CFCFD2]">
        <p className="text-white">{data.author}</p>
        <p>{data.company}</p>
      </div>

      {/* glow */}
      <div className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-b from-[#7C5CFF]/5 to-[#00D1FF]/5" />
    </motion.div>
  );
}
