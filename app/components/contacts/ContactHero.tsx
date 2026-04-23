interface Props {
  dict: {
    headline: string;
    subtitle: string;
    trust1: string;
    trust2: string;
    trust3: string;
  };
}

export default function ContactHero({ dict }: Props) {
  return (
    <section className="relative w-full bg-[#0B0B0C] pt-[140px] pb-[80px] overflow-hidden">
      {/* subtle background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-[#7C5CFF]/10 blur-[140px]" />
        <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-[#00D1FF]/10 blur-[140px]" />
      </div>

      <div className="relative max-w-[1280px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* LEFT */}
          <div>
            <h1 className="text-[40px] md:text-[48px] lg:text-[56px] font-bold text-white leading-[1.1] tracking-tight">
              {dict.headline}
            </h1>

            <p className="mt-6 text-[18px] md:text-[20px] text-[#CFCFD2] max-w-[560px] leading-relaxed">
              {dict.subtitle}
            </p>
          </div>

          {/* RIGHT - TRUST BLOCK */}
          <div className="flex flex-col gap-5 mt-4 lg:mt-2">
            <TrustItem>{dict.trust1}</TrustItem>
            <TrustItem>{dict.trust2}</TrustItem>
            <TrustItem>{dict.trust3}</TrustItem>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustItem({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 group">
      <div className="mt-2 w-1.5 h-1.5 rounded-full bg-[#7C5CFF] group-hover:bg-[#00D1FF] transition-colors duration-300" />
      <p className="text-[14px] md:text-[15px] text-[#8A8A92] leading-relaxed">
        {children}
      </p>
    </div>
  );
}
