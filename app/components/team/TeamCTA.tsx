import Link from "next/link";

import type { Locale } from "../../i18n/config";

interface Props {
  dict: {
    headline: string;
    subtitle: string;
    trust: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  locale: Locale;
}

export default function TeamCTA({ dict, locale }: Props) {
  return (
    <section className="relative w-full bg-[#0B0B0C] py-28 md:py-36 overflow-hidden">
      {/* background glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[500px] w-[500px] rounded-full bg-gradient-to-r from-[#7C5CFF]/20 to-[#00D1FF]/20 blur-[120px]" />
      </div>

      <div className="relative max-w-[900px] mx-auto px-6 md:px-10 text-center">
        {/* HEADLINE */}
        <h2 className="text-[34px] md:text-[48px] lg:text-[56px] font-semibold text-white tracking-tight leading-tight opacity-0 animate-fadeUp">
          {dict.headline}
        </h2>

        {/* SUBTITLE */}
        <p className="mt-5 text-[16px] md:text-[18px] text-[#CFCFD2] max-w-[620px] mx-auto leading-relaxed opacity-0 animate-fadeUp delay-100">
          {dict.subtitle}
        </p>

        {/* TRUST LINE */}
        <p className="mt-6 text-[14px] text-[#8A8A92] opacity-0 animate-fadeUp delay-200">
          {dict.trust}
        </p>

        {/* CTA BUTTONS */}
        <div className="mt-10 flex flex-col md:flex-row items-center justify-center gap-4 opacity-0 animate-fadeUp delay-300">
          <Link
            href={`/${locale}/contacts`}
            className="px-6 py-3 rounded-[12px] bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] text-white font-medium text-[15px] hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(124,92,255,0.25)] transition-all duration-300"
          >
            {dict.ctaPrimary}
          </Link>

          <Link
            href={`/${locale}/contacts`}
            className="px-6 py-3 rounded-[12px] border border-[#2A2A2E] text-[#CFCFD2] text-[15px] hover:text-white hover:bg-[#111113] transition-all duration-300"
          >
            {dict.ctaSecondary}
          </Link>
        </div>
      </div>
    </section>
  );
}
