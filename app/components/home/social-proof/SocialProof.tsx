"use client";

import { motion } from "framer-motion";
import LogoStrip from "./LogoStrip";
import FeaturedTestimonial from "./FeaturedTestimonial";
import TestimonialCard from "./TestimonialCard";

interface Testimonial {
  quote: string;
  author: string;
  company: string;
}

interface Props {
  dict: {
    testimonialsHeading: string;
    featuredQuote: string;
    featuredAuthor: string;
    featuredKpi1Value: string;
    featuredKpi1Label: string;
    featuredKpi2: string;
    testimonials: Testimonial[];
  };
}

export default function SocialProof({ dict }: Props) {
  return (
    <section className="bg-[#0B0B0C] py-24">
      <div className="mx-auto max-w-[1280px] px-8">
        {/* LOGOS */}
        <LogoStrip />

        {/* FEATURED TESTIMONIAL */}
        <div className="mt-20">
          <FeaturedTestimonial
            quote={dict.featuredQuote}
            author={dict.featuredAuthor}
            kpi1Value={dict.featuredKpi1Value}
            kpi1Label={dict.featuredKpi1Label}
            kpi2={dict.featuredKpi2}
          />
        </div>

        {/* GRID */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {dict.testimonials.map((t, i) => (
            <TestimonialCard key={i} data={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
