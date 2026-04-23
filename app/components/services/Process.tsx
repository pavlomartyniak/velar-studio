interface Step {
  number: string;
  title: string;
  description: string;
}

interface Props {
  dict: {
    title: string;
    subtitle: string;
    steps: Step[];
  };
}

export default function Process({ dict }: Props) {
  return (
    <section className="w-full bg-[#0B0B0C] py-[120px]">
      <div className="max-w-[1280px] mx-auto px-8">
        {/* TITLE */}
        <div className="mb-20">
          <h2 className="text-[44px] md:text-[48px] font-bold text-white tracking-tight">
            {dict.title}
          </h2>
          <p className="mt-4 text-[#CFCFD2] text-[16px] max-w-[520px]">
            {dict.subtitle}
          </p>
        </div>

        {/* STEPS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* connector line (desktop only) */}
          <div className="hidden md:block absolute top-[32px] left-0 right-0 h-[1px] bg-[#1A1A1D]" />

          {dict.steps.map((step) => (
            <div
              key={step.number}
              className="group relative bg-transparent md:bg-[#111113] rounded-[16px] p-6 transition-all duration-300 hover:-translate-y-2 hover:bg-[#111113]"
            >
              {/* number */}
              <div className="text-[14px] font-medium text-[#7C5CFF] mb-4">
                {step.number}
              </div>

              {/* title */}
              <h3 className="text-[20px] font-semibold text-white">
                {step.title}
              </h3>

              {/* description */}
              <p className="mt-3 text-[15px] text-[#CFCFD2] leading-relaxed">
                {step.description}
              </p>

              {/* subtle glow underline */}
              <div className="mt-6 h-[1px] w-0 group-hover:w-full transition-all duration-300 bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
