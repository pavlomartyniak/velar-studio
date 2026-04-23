"use client";

import { motion } from "framer-motion";
import FeaturedCase from "./FeaturedCase";
import CaseCard from "./CaseCard";
import Container from "@/app/components/ui/Container";
import SectionHeader from "@/app/components/ui/SectionHeader";
import { FEATURED_WORK_IMAGES } from "@/app/lib/constants";

import type { Locale } from "../../../i18n/config";

interface Props {
  dict: {
    title: string;
    ecommerceTitle: string;
    ecommerceDesc: string;
    ecommerceKpi: string;
    saasTitle: string;
    saasDesc: string;
    saasKpi: string;
    viewProject: string;
    featuredProject: {
      label: string;
      title: string;
      description: string;
      kpi1: { value: string; label: string };
      kpi2: { value: string; label: string };
      kpi3: { value: string; label: string };
      cta: string;
    };
  };
  locale: Locale;
}

export default function FeaturedWork({ dict, locale }: Props) {
  const cases = [
    {
      title: dict.ecommerceTitle,
      description: dict.ecommerceDesc,
      kpi: dict.ecommerceKpi,
      ctaLabel: dict.viewProject,
      href: `/${locale}/portfolio/ecommerce-brand`,
      image: FEATURED_WORK_IMAGES[0],
    },
    {
      title: dict.saasTitle,
      description: dict.saasDesc,
      kpi: dict.saasKpi,
      ctaLabel: dict.viewProject,
      href: `/${locale}/portfolio/saas-dashboard`,
      image: FEATURED_WORK_IMAGES[1],
    },
  ];

  return (
    <section className="bg-[#0B0B0C] py-24">
      <Container>
        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <SectionHeader title={dict.title} />
        </motion.div>

        {/* MAIN CASE */}
        <div className="mt-16">
          <FeaturedCase dict={dict.featuredProject} locale={locale} />
        </div>

        {/* GRID */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {cases.map((c, i) => (
            <CaseCard key={i} {...c} delay={i * 0.1} />
          ))}
        </div>
      </Container>
    </section>
  );
}

