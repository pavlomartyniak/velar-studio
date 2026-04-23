"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

import type { Locale } from "../../../i18n/config";

interface Props {
  dict: {
    label: string;
    title: string;
    description: string;
    kpi1: { value: string; label: string };
    kpi2: { value: string; label: string };
    kpi3: { value: string; label: string };
    cta: string;
  };
  locale: Locale;
}

export default function FeaturedCase({ dict, locale }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="group bg-[#111113] border border-[#1A1A1D] rounded-[24px] p-6 md:p-10 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* IMAGE */}
        <div className="relative w-full h-[260px] md:h-[320px] lg:h-[360px] rounded-[16px] overflow-hidden">
          <Image
            src="https://cdn.dribbble.com/userupload/37442177/file/original-47f91d5eff713917e3a383337b11632c.png?resize=2048x1536&vertical=center"
            alt="Fintech SaaS Platform"
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* CONTENT */}
        <div>
          <p className="text-[12px] tracking-[0.2em] text-[#8A8A92] uppercase mb-3">
            {dict.label}
          </p>

          <h3 className="text-[26px] md:text-[28px] font-semibold text-white">
            {dict.title}
          </h3>

          <p className="mt-4 text-[#CFCFD2] max-w-[480px]">
            {dict.description}
          </p>

          {/* KPI */}
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <span className="text-white">
              <span className="bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] bg-clip-text text-transparent font-semibold">
                {dict.kpi1.value}
              </span>{" "}
              {dict.kpi1.label}
            </span>
            <span className="text-white">
              <span className="bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] bg-clip-text text-transparent font-semibold">
                {dict.kpi2.value}
              </span>{" "}
              {dict.kpi2.label}
            </span>
            <span className="text-white">
              <span className="bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] bg-clip-text text-transparent font-semibold">
                {dict.kpi3.value}
              </span>{" "}
              {dict.kpi3.label}
            </span>
          </div>

          {/* CTA */}
          <Link
            href={`/${locale}/portfolio/fintech-saas`}
            className="inline-flex items-center gap-2 mt-8 text-white font-medium group/link"
          >
            {dict.cta}
            <span className="transition-transform duration-300 group-hover/link:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
