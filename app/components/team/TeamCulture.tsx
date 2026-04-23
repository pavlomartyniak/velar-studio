interface Principle {
  title: string;
  desc: string;
}
interface Quote {
  text: string;
}

interface Props {
  dict: {
    title: string;
    subtitle: string;
    principles: Principle[];
    quotes: Quote[];
  };
}

function PrincipleCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="group py-6 border-b border-[#1A1A1D] hover:border-[#2A2A2E] transition-all duration-300">
      <h3 className="text-[18px] md:text-[20px] font-medium text-white">
        {title}
      </h3>
      <p className="mt-2 text-[15px] text-[#CFCFD2] leading-relaxed max-w-[520px]">
        {desc}
      </p>
    </div>
  );
}

function QuoteCard({ text }: { text: string }) {
  return (
    <div className="group rounded-[18px] bg-[#111113] border border-[#1A1A1D] p-6 hover:-translate-y-1 hover:border-[#2A2A2E] hover:shadow-[0_0_40px_rgba(124,92,255,0.12)] transition-all duration-300">
      <p className="text-[16px] md:text-[17px] text-white leading-relaxed">
        "{text}"
      </p>
    </div>
  );
}

export default function TeamCulture({ dict }: Props) {
  return (
    <section className="relative w-full bg-[#0B0B0C] py-24 md:py-32 overflow-hidden">
      {/* subtle right-side glow */}
      <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-l from-[#7C5CFF]/10 to-[#00D1FF]/10 blur-[120px]" />

      <div className="relative max-w-[1200px] mx-auto px-6 md:px-10">
        {/* HEADER */}
        <div className="mb-16">
          <h2 className="text-[32px] md:text-[40px] font-semibold text-white tracking-tight">
            {dict.title}
          </h2>
          <p className="mt-4 text-[#CFCFD2] text-[16px] md:text-[18px] max-w-[600px]">
            {dict.subtitle}
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* LEFT: PRINCIPLES */}
          <div className="opacity-0 animate-fadeUp">
            {dict.principles.map((p) => (
              <PrincipleCard key={p.title} title={p.title} desc={p.desc} />
            ))}
          </div>

          {/* RIGHT: QUOTES */}
          <div className="space-y-6 opacity-0 animate-fadeUp delay-100">
            {dict.quotes.map((q) => (
              <QuoteCard key={q.text} text={q.text} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
