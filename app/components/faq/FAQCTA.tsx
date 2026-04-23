import Link from "next/link";
import clsx from "clsx";

import type { Locale } from "../../i18n/config";

interface Props {
  dict: {
    headline: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  locale: Locale;
}

export default function FAQCTA({ dict, locale }: Props) {
  return (
    <section className="w-full bg-[#0B0B0C] py-[100px]">
      <div className="max-w-[900px] mx-auto px-8 text-center">
        {/* HEADLINE */}
        <h2 className="text-[32px] md:text-[40px] font-bold text-white leading-tight tracking-tight">
          {dict.headline}
        </h2>

        {/* SUBTEXT */}
        <p className="mt-4 text-[16px] md:text-[18px] text-[#CFCFD2] max-w-[600px] mx-auto leading-relaxed">
          {dict.subtitle}
        </p>

        {/* CTA */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={`/${locale}/contacts`}
            className={clsx(
              "w-full sm:w-auto px-8 py-4 rounded-[12px]",
              "border border-[#2A2A2E]",
              "text-[#CFCFD2] hover:text-white",
              "hover:bg-[#111113]",
              "transition-all duration-300",
            )}
          >
            {dict.ctaPrimary}
          </Link>

          <Link
            href={`/${locale}/portfolio`}
            className={clsx(
              "w-full sm:w-auto px-8 py-4 rounded-[12px]",
              "text-white font-medium",
              "bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF]",
              "transition-all duration-300",
              "hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(124,92,255,0.25)]",
              "active:scale-[0.97]",
            )}
          >
            {dict.ctaSecondary}
          </Link>
        </div>
      </div>
    </section>
  );
}
