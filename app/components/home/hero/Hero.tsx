"use client";

import { motion } from "framer-motion";
import HeroVisual from "./HeroVisual";
import Container from "@/app/components/ui/Container";
import Button from "@/app/components/ui/Button";

import type { Locale } from "../../../i18n/config";

interface Props {
  dict: {
    headline: string;
    subheadline: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trust: string;
  };
  locale: Locale;
}

export default function Hero({ dict, locale }: Props) {
  return (
    <section className="relative bg-[#0B0B0C] overflow-hidden pt-5">
      {/* subtle gradient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#7C5CFF]/20 to-[#00D1FF]/20 blur-[120px]" />
      </div>

      <Container className="relative min-h-[90vh] flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
          {/* LEFT CONTENT */}
          <div className="flex flex-col items-start">
            {/* H1 */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-[40px] md:text-[56px] lg:text-[68px] leading-[1.1] font-bold tracking-[-0.02em] text-white"
            >
              {dict.headline}
              <br />
              <span className="text-[#CFCFD2]">{dict.subheadline}</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6, ease: "easeOut" }}
              className="mt-6 text-[18px] md:text-[20px] text-[#CFCFD2] max-w-[520px]"
            >
              {dict.subtitle}
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <Button href={`/${locale}/contacts`} variant="primary">
                {dict.ctaPrimary}
              </Button>

              <Button href={`/${locale}/portfolio`} variant="secondary">
                {dict.ctaSecondary}
              </Button>
            </motion.div>

            {/* Trust */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 text-sm text-[#8A8A92]"
            >
              {dict.trust}
            </motion.p>
          </div>

          {/* RIGHT VISUAL */}
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}
