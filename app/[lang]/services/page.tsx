import { getDictionary } from "../../i18n/dictionaries";
import type { Locale } from "../../i18n/config";
import CoreServicesGrid from "../../components/services/CoreServicesGrid";
import FinalCTA from "../../components/services/FinalCTA";
import Positioning from "../../components/services/Positioning";
import Process from "../../components/services/Process";
import Proof from "../../components/services/Proof";
import ServicesHero from "../../components/services/ServicesHero";

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = await getDictionary(locale);
  const s = dict.services;

  return (
    <main className="flex flex-col bg-[#0B0B0C] text-white">
      <section>
        <ServicesHero dict={s.hero} locale={locale} />
      </section>
      <section>
        <CoreServicesGrid dict={s.grid} />
      </section>
      <section>
        <Process dict={s.process} />
      </section>
      <section>
        <Proof dict={s.proof} />
      </section>
      <section>
        <Positioning dict={s.positioning} />
      </section>
      <section>
        <FinalCTA dict={s.cta} locale={locale} />
      </section>
    </main>
  );
}
