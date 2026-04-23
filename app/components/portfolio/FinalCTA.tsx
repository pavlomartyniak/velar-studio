import Container from "@/app/components/ui/Container";
import SectionHeader from "@/app/components/ui/SectionHeader";
import Button from "@/app/components/ui/Button";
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

export default function FinalCTA({ dict, locale }: Props) {
  return (
    <section className="relative w-full bg-[#0B0B0C] py-[100px] md:py-[140px] overflow-hidden">
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 w-[700px] h-[700px] -translate-x-1/2 -translate-y-1/2 bg-[#7C5CFF]/10 blur-[160px]" />
        <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 bg-[#00D1FF]/10 blur-[180px]" />
      </div>

      <Container className="relative max-w-[1000px] text-center">
        <SectionHeader
          title={dict.headline}
          subtitle={dict.subtitle}
          centered
        />

        {/* CTA BUTTONS */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button href={`/${locale}/contacts`} variant="primary" className="px-8">
            {dict.ctaPrimary}
            <span className="ml-2">→</span>
          </Button>

          <Button href={`/${locale}/contacts`} variant="secondary" className="px-8">
            {dict.ctaSecondary}
          </Button>
        </div>
      </Container>
    </section>
  );
}
