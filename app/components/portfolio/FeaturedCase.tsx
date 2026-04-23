import Image from "next/image";
import Link from "next/link";

import type { Locale } from "../../i18n/config";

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
    <section className="w-full bg-[#0B0B0C] py-[80px]">
      <div className="max-w-[1280px] mx-auto px-8">
        {/* CARD */}
        <div className="group relative bg-[#111113] border border-[#1A1A1D] rounded-[24px] p-[40px] md:p-[48px] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* IMAGE */}
            <div className="relative w-full h-[260px] md:h-[340px] rounded-[18px] overflow-hidden">
              <Image
                src="https://cdn.dribbble.com/userupload/37442177/file/original-47f91d5eff713917e3a383337b11632c.png"
                alt="Fintech SaaS Platform"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                priority
              />
            </div>

            {/* CONTENT */}
            <div>
              {/* LABEL */}
              <p className="text-[12px] tracking-[0.2em] text-[#8A8A92] uppercase">
                {dict.label}
              </p>

              {/* TITLE */}
              <h2 className="mt-3 text-[32px] md:text-[40px] font-bold text-white leading-[1.1]">
                {dict.title}
              </h2>

              {/* DESCRIPTION */}
              <p className="mt-4 text-[16px] md:text-[18px] text-[#CFCFD2] max-w-[520px]">
                {dict.description}
              </p>

              {/* KPI */}
              <div className="mt-8 grid grid-cols-3 gap-6">
                <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <p className="text-[22px] md:text-[26px] font-bold bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] bg-clip-text text-transparent">
                    {dict.kpi1.value}
                  </p>
                  <p className="text-[12px] text-[#8A8A92] mt-1">
                    {dict.kpi1.label}
                  </p>
                </div>

                <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700">
                  <p className="text-[22px] md:text-[26px] font-bold bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] bg-clip-text text-transparent">
                    {dict.kpi2.value}
                  </p>
                  <p className="text-[12px] text-[#8A8A92] mt-1">
                    {dict.kpi2.label}
                  </p>
                </div>

                <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-900">
                  <p className="text-[22px] md:text-[26px] font-bold bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] bg-clip-text text-transparent">
                    {dict.kpi3.value}
                  </p>
                  <p className="text-[12px] text-[#8A8A92] mt-1">
                    {dict.kpi3.label}
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-10">
                <Link
                  href={`/${locale}/portfolio/fintech-saas`}
                  className="inline-flex items-center gap-2 text-white font-medium group/link"
                >
                  {dict.cta}
                  <span className="transition-transform duration-200 group-hover/link:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
