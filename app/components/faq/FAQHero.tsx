import Container from "@/app/components/ui/Container";
import SectionHeader from "@/app/components/ui/SectionHeader";
import type { Locale } from "../../i18n/config";
import Link from "next/link";

interface Props {
  dict: {
    title: string;
    subtitle: string;
    contactUs: string;
  };
  locale: Locale;
}

export default function FAQHero({ dict, locale }: Props) {
  return (
    <section className="relative w-full bg-[#0B0B0C] pt-[140px] pb-[100px] overflow-hidden">
      {/* subtle background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#7C5CFF]/8 blur-[160px]" />
      </div>

      <Container className="relative">
        <SectionHeader title={dict.title} subtitle={dict.subtitle} centered />

        {/* OPTIONAL CTA */}
        <div className="mt-8">
          <Link
            href={`/${locale}/contacts`}
            className="inline-flex items-center px-6 py-3 rounded-[10px] border border-[#2A2A2E] text-[#CFCFD2] hover:text-white hover:bg-[#111113] transition-all duration-300"
          >
            {dict.contactUs}
          </Link>
        </div>
      </Container>
    </section>
  );
}
