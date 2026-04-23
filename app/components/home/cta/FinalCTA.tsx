"use client";

import { motion } from "framer-motion";
import Container from "@/app/components/ui/Container";
import SectionHeader from "@/app/components/ui/SectionHeader";
import Button from "@/app/components/ui/Button";

import type { Locale } from "../../../i18n/config";

interface Props {
  dict: {
    headline: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trust: string;
  };
  locale: Locale;
}

export default function FinalCTA({ dict, locale }: Props) {
  return (
    <section className="relative bg-[#0B0B0C] overflow-hidden">
      {/* background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gradient-to-r from-[#7C5CFF]/20 to-[#00D1FF]/20 blur-[140px] animate-pulse" />
      </div>

      <Container className="relative py-[120px] max-w-[1000px] text-center">
        {/* HEADLINE & SUBTEXT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            title={dict.headline}
            subtitle={dict.subtitle}
            centered
            as="h2"
          />
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button href={`/${locale}/contacts`} variant="primary" className="px-8">
            {dict.ctaPrimary}
          </Button>

          <Button href={`/${locale}/portfolio`} variant="secondary" className="px-8">
            {dict.ctaSecondary}
          </Button>
        </motion.div>

        {/* TRUST LINE */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-sm text-[#8A8A92]"
        >
          {dict.trust}
        </motion.p>
      </Container>
    </section>
  );
}
