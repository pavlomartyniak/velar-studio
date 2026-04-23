interface Pillar {
  title: string;
  description: string;
}

interface Props {
  dict: {
    headline: string;
    subtitle: string;
    pillars: Pillar[];
  };
}

export default function Positioning({ dict }: Props) {
  return (
    <section className="w-full bg-[#0B0B0C] py-[140px] relative overflow-hidden">
      {/* subtle background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#7C5CFF]/10 blur-[160px]" />
      </div>

      <div className="max-w-[1100px] mx-auto px-8 text-center relative">
        {/* MAIN STATEMENT */}
        <h2 className="text-[36px] md:text-[44px] font-bold text-white leading-[1.15] tracking-tight">
          {dict.headline}
        </h2>

        {/* SUPPORTING TEXT */}
        <p className="mt-6 text-[16px] md:text-[18px] text-[#CFCFD2] max-w-[640px] mx-auto leading-relaxed">
          {dict.subtitle}
        </p>

        {/* PILLARS */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {dict.pillars.map((p) => (
            <div
              key={p.title}
              className="group relative p-6 rounded-[18px] transition-all duration-300 hover:bg-[#111113] hover:-translate-y-2"
            >
              {/* underline animation */}
              <div className="absolute bottom-0 left-6 right-6 h-[1px] bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              <h3 className="text-[18px] md:text-[20px] font-semibold text-white">
                {p.title}
              </h3>

              <p className="mt-3 text-[15px] text-[#CFCFD2] leading-relaxed">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
