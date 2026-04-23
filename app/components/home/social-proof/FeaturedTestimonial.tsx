"use client";

import { motion } from "framer-motion";

interface Props {
  quote: string;
  author: string;
  kpi1Value: string;
  kpi1Label: string;
  kpi2: string;
}

export default function FeaturedTestimonial({
  quote,
  author,
  kpi1Value,
  kpi1Label,
  kpi2,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-[#111113] border border-[#1A1A1D] rounded-[24px] p-10"
    >
      {/* quote */}
      <p className="text-[22px] md:text-[26px] leading-relaxed text-white font-medium">
        "{quote}"
      </p>

      {/* KPI */}
      <div className="mt-6 flex flex-col md:flex-row md:items-center gap-3 md:gap-6 text-[#CFCFD2] text-sm">
        <span className="text-white">
          <span className="bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] bg-clip-text text-transparent font-semibold">
            {kpi1Value}
          </span>{" "}
          {kpi1Label}
        </span>
        <span>{kpi2}</span>
      </div>

      {/* author */}
      <p className="mt-6 text-[#8A8A92] text-sm">{author}</p>
    </motion.div>
  );
}
