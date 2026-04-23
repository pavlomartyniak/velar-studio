import clsx from "clsx";
import Container from "@/app/components/ui/Container";
import SectionHeader from "@/app/components/ui/SectionHeader";
import Card from "@/app/components/ui/Card";
import GradientText from "@/app/components/ui/GradientText";

interface KPI {
  value: string;
  label: string;
}
interface Result {
  title: string;
  description: string;
}

interface Props {
  dict: {
    kpiTitle: string;
    kpiSubtitle: string;
    kpis: KPI[];
    featuredLabel: string;
    featuredTitle: string;
    featuredDesc: string;
    results: Result[];
  };
}

export default function Proof({ dict }: Props) {
  return (
    <section className="w-full bg-[#0B0B0C] py-[120px]">
      <Container className="space-y-16">
        {/* KPI BLOCK */}
        <Card className="p-10 md:p-12">
          <SectionHeader title={dict.kpiTitle} subtitle={dict.kpiSubtitle} />

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {dict.kpis.map((kpi) => (
              <div key={kpi.label}>
                <div className="text-[28px] md:text-[32px] font-bold">
                  <GradientText>{kpi.value}</GradientText>
                </div>
                <div className="text-[#8A8A92] text-[14px] mt-1">
                  {kpi.label}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* FEATURED RESULT */}
        <Card className="p-10 hover:-translate-y-2 transition-all duration-300">
          <div className="text-[#7C5CFF] text-[12px] font-medium mb-3">
            {dict.featuredLabel}
          </div>

          <h3 className="text-[24px] md:text-[28px] font-semibold text-white">
            {dict.featuredTitle}
          </h3>

          <p className="mt-3 text-[#CFCFD2] text-[16px] max-w-[720px]">
            {dict.featuredDesc}
          </p>
        </Card>

        {/* SMALL CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dict.results.map((r) => (
            <Card
              key={r.title}
              className="p-6 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(124,92,255,0.12)]"
            >
              <h4 className="text-[18px] font-semibold text-white">
                {r.title}
              </h4>

              <p className="mt-3 text-[#CFCFD2] text-[14px] leading-relaxed">
                {r.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
