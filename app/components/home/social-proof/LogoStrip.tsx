"use client";

import Image from "next/image";

import { CLIENT_LOGOS } from "@/app/lib/constants";

export default function LogoStrip() {
  const looped = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section className="w-full overflow-hidden py-10 bg-[#0B0B0C]">
      <div className="relative">
        {/* edge fades (premium detail) */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-[#0B0B0C] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-[#0B0B0C] to-transparent z-10" />

        {/* marquee */}
        <div className="flex w-max items-center gap-16 animate-marquee hover:[animation-play-state:paused]">
          {looped.map((logo, i) => (
            <div
              key={i}
              className="relative h-[32px] w-[140px] shrink-0 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            >
              <Image
                src={logo}
                alt="Client logo"
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
