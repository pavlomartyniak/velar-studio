import { getDictionary } from "../../i18n/dictionaries";
import type { Locale } from "../../i18n/config";
import FeaturedCase from "../../components/portfolio/FeaturedCase";
import FinalCTA from "../../components/portfolio/FinalCTA";
import GridCases from "../../components/portfolio/GridCases";
import PortfolioHero from "../../components/portfolio/PortfolioHero";

export default async function Portfolio({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = await getDictionary(locale);

  return (
    <main className="flex flex-col">
      <section>
        <PortfolioHero dict={dict.portfolio.hero} />
      </section>
      <section>
        <FeaturedCase dict={dict.portfolio.featuredCase} locale={locale} />
      </section>
      <section>
        <GridCases dict={dict.portfolio.grid} locale={locale} />
      </section>
      <section>
        <FinalCTA dict={dict.portfolio.cta} locale={locale} />
      </section>
    </main>
  );
}
