"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

interface Props {
  title: string;
  description: string;
  kpi: string;
  image: string;
  ctaLabel: string;
  href: string;
  delay?: number;
}

export default function CaseCard({
  title,
  description,
  kpi,
  image,
  ctaLabel,
  href,
  delay = 0,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className="group bg-[#111113] border border-[#1A1A1D] rounded-[20px] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      {/* IMAGE */}
      <div className="relative w-full h-[180px] rounded-[14px] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* CONTENT */}
      <div className="mt-5">
        <h4 className="text-[22px] font-semibold text-white">{title}</h4>

        <p className="mt-2 text-[#CFCFD2] text-sm">{description}</p>

        <p className="mt-3 text-sm text-white">{kpi}</p>

        <Link
          href={href}
          className="inline-flex items-center gap-2 mt-4 text-sm text-white group/link"
        >
          {ctaLabel}
          <span className="transition-transform duration-300 group-hover/link:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </motion.div>
  );
}
