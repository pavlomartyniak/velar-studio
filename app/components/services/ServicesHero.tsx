import Container from "@/app/components/ui/Container";
import SectionHeader from "@/app/components/ui/SectionHeader";
import type { Locale } from "../../i18n/config";
import Link from "next/link";

interface Props {
  dict: {
    headline: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  locale: Locale;
}

export default function ServicesHero({ dict, locale }: Props) {
  return (
    <section className="relative w-full bg-[#0B0B0C] pt-[140px] pb-[100px] overflow-hidden">
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#7C5CFF]/10 blur-[160px]" />
        <div className="absolute bottom-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#00D1FF]/10 blur-[180px]" />
      </div>

      <Container className="relative">
        <SectionHeader
          title={dict.headline}
          subtitle={dict.subtitle}
          centered
          as="h1"
        />

        {/* CTA */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href={`/${locale}/contacts`}
            className="group relative inline-flex items-center justify-center px-8 py-4 rounded-[12px] text-white font-medium bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(124,92,255,0.35)] active:scale-[0.98]"
          >
            {dict.ctaPrimary}
            <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>

          <Link
            href={`/${locale}/portfolio`}
            className="px-8 py-4 rounded-[12px] border border-[#2A2A2E] text-[#CFCFD2] hover:text-white hover:bg-[#111113] transition-all duration-300"
          >
            {dict.ctaSecondary}
          </Link>
        </div>
      </Container>
    </section>
  );
}
