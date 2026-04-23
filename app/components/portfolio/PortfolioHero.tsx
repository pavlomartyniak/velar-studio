"use client";

import { useState } from "react";
import clsx from "clsx";
import Container from "@/app/components/ui/Container";
import SectionHeader from "@/app/components/ui/SectionHeader";

interface Props {
  dict: {
    title: string;
    subtitle: string;
    filters: string[];
  };
}

export default function PortfolioHero({ dict }: Props) {
  const [active, setActive] = useState<string>(dict.filters[0]);

  return (
    <section className="relative w-full overflow-hidden bg-[#0B0B0C] pt-[120px] pb-[80px]">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#7C5CFF]/10 blur-[140px]" />
        <div className="absolute bottom-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#00D1FF]/10 blur-[160px]" />
      </div>

      <Container className="relative text-center">
        <SectionHeader
          title={dict.title}
          subtitle={dict.subtitle}
          centered
          as="h1"
        />

        {/* FILTERS */}
        <div className="mt-10 flex md:justify-center gap-3 overflow-x-auto md:overflow-visible pb-2">
          {dict.filters.map((filter) => {
            const isActive = active === filter;

            return (
              <button
                key={filter}
                onClick={() => setActive(filter)}
                className={clsx(
                  "relative px-4 py-2 rounded-[12px] text-[14px] whitespace-nowrap transition-all duration-200",
                  isActive
                    ? "text-white bg-[#111113] shadow-[0_0_20px_rgba(124,92,255,0.15)]"
                    : "text-[#CFCFD2] border border-[#2A2A2E] hover:bg-[#111113] hover:text-white",
                )}
              >
                {isActive && (
                  <span className="absolute inset-0 rounded-[12px] p-[1px] bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] mask-gradient" />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>
      </Container>

      {/* helper for gradient border */}
      <style jsx>{`
        .mask-gradient {
          -webkit-mask:
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }
      `}</style>
    </section>
  );
}
