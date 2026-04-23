interface Props {
  dict: {
    headline: string;
    subtitle: string;
    remoteFirst: string;
    experience: string;
    shipped: string;
  };
}

export default function TeamHero({ dict }: Props) {
  return (
    <section className="relative w-full bg-[#0B0B0C] overflow-hidden">
      {/* subtle glow background */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[600px] w-[600px] rounded-full bg-gradient-to-r from-[#7C5CFF]/20 to-[#00D1FF]/20 blur-[120px]" />
      </div>

      <div className="relative max-w-[1100px] mx-auto px-6 md:px-10 py-28 md:py-36 text-center">
        {/* HEADLINE */}
        <h1 className="text-[42px] md:text-[56px] lg:text-[64px] font-semibold text-white tracking-tight leading-[1.05] opacity-0 animate-fadeUp">
          {dict.headline}
        </h1>

        {/* SUBTITLE */}
        <p className="mt-6 text-[16px] md:text-[18px] lg:text-[20px] text-[#CFCFD2] max-w-[720px] mx-auto leading-relaxed opacity-0 animate-fadeUp delay-100">
          {dict.subtitle}
        </p>

        {/* TRUST METRICS */}
        <div className="mt-10 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-10 text-[#8A8A92] text-[14px] md:text-[15px] opacity-0 animate-fadeUp delay-200">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF]" />
            {dict.remoteFirst}
          </div>

          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF]" />
            {dict.experience}
          </div>

          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF]" />
            {dict.shipped}
          </div>
        </div>
      </div>
    </section>
  );
}
