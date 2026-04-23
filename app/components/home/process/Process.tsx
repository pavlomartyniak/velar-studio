"use client";

import { motion } from "framer-motion";
import StepCard from "./StepCard";

import Container from "@/app/components/ui/Container";
import SectionHeader from "@/app/components/ui/SectionHeader";

interface Step {
  number: string;
  title: string;
  text: string;
}

interface Props {
  dict: {
    title: string;
    note: string;
    steps: Step[];
  };
}

export default function Process({ dict }: Props) {
  return (
    <section className="bg-[#0B0B0C] py-24">
      <Container>
        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader title={dict.title} />
        </motion.div>

        {/* STEPS */}
        <div className="mt-16 relative">
          {/* connector line (desktop) */}
          <div className="hidden md:block absolute top-[120px] left-0 right-0 h-[1px] bg-[#2A2A2E]" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 relative">
            {dict.steps.map((step, i) => (
              <StepCard key={step.number} step={step} index={i} />
            ))}
          </div>
        </div>

        {/* UX NOTE */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-[#CFCFD2] text-center max-w-[720px] mx-auto"
        >
          {dict.note}
        </motion.p>
      </Container>
    </section>
  );
}
