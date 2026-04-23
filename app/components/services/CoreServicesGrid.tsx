import clsx from "clsx";

interface Service {
  title: string;
  description: string;
  value: string;
}

interface Props {
  dict: {
    services: Service[];
  };
}

export default function CoreServicesGrid({ dict }: Props) {
  return (
    <section className="w-full bg-[#0B0B0C] py-[100px]">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dict.services.map((s) => (
            <div
              key={s.title}
              className={clsx(
                "group relative bg-[#111113] border border-[#1A1A1D] rounded-[20px] p-8",
                "transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(124,92,255,0.12)]",
              )}
            >
              {/* gradient hover border */}
              <div className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition pointer-events-none">
                <div className="absolute inset-0 rounded-[20px] p-[1px] bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF]" />
              </div>

              <div className="relative z-10">
                <h3 className="text-[22px] font-semibold text-white">
                  {s.title}
                </h3>

                <p className="mt-3 text-[#CFCFD2] text-[15px]">
                  {s.description}
                </p>

                <p className="mt-5 text-[13px] text-[#8A8A92]">{s.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
