"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

interface Step {
  number: string;
  title: string;
  text: string;
}

export default function StepCard({
  step,
  index,
}: {
  step: Step;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={clsx(
        "relative group p-6 md:p-8 rounded-[16px] transition-all duration-300",
        "hover:bg-[#111113] hover:-translate-y-1",
      )}
    >
      {/* big number background */}
      <div className="absolute -top-6 left-0 text-[64px] font-bold text-white/5 select-none">
        {step.number}
      </div>

      {/* content */}
      <div className="relative z-10">
        <h3 className="text-[20px] md:text-[22px] font-semibold text-white">
          {step.title}
        </h3>

        <p className="mt-3 text-[#CFCFD2] text-[15px] leading-relaxed">
          {step.text}
        </p>
      </div>

      {/* subtle glow on hover */}
      <div className="absolute inset-0 rounded-[16px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-b from-[#7C5CFF]/5 to-[#00D1FF]/5" />
    </motion.div>
  );
}
