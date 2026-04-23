import Image from "next/image";
import Link from "next/link";
import { PORTFOLIO_IMAGES, PORTFOLIO_SLUGS } from "@/app/lib/constants";
import Container from "@/app/components/ui/Container";
import Card from "@/app/components/ui/Card";
import GradientText from "@/app/components/ui/GradientText";

interface CaseDict {
  title: string;
  category: string;
  kpi: string;
}

interface Props {
  dict: {
    cases: CaseDict[];
  };
  locale: string;
}

export default function GridCases({ dict, locale }: Props) {
  return (
    <section className="w-full bg-[#0B0B0C] py-[80px]">
      <Container>
        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dict.cases.map((item, index) => {
            const image = PORTFOLIO_IMAGES[index];
            const slug = PORTFOLIO_SLUGS[index];

            return (
              <Card key={slug}>
                <Link
                  href={`/${locale}/portfolio/${slug}`}
                  className="group block h-full"
                >
                  {/* IMAGE */}
                  <div className="relative w-full aspect-[4/3] overflow-hidden">
                    <Image
                      src={image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                      loading="lazy"
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="p-5">
                    {/* CATEGORY */}
                    <p className="text-[12px] text-[#8A8A92] uppercase tracking-wide">
                      {item.category}
                    </p>

                    {/* TITLE */}
                    <h3 className="mt-2 text-[20px] font-semibold text-white leading-snug">
                      {item.title}
                    </h3>

                    {/* KPI */}
                    <p className="mt-3 text-[14px] text-[#CFCFD2]">
                      <GradientText>{item.kpi}</GradientText>
                    </p>
                  </div>
                </Link>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
