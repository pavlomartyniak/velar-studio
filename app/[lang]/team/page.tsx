import { getDictionary } from "../../i18n/dictionaries";
import type { Locale } from "../../i18n/config";
import TeamCTA from "../../components/team/TeamCTA";
import TeamCulture from "../../components/team/TeamCulture";
import TeamGrid from "../../components/team/TeamGrid";
import TeamHero from "../../components/team/TeamHero";

export default async function TeamPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = await getDictionary(locale);
  const t = dict.team;

  return (
    <main className="flex flex-col bg-[#0B0B0C] text-white">
      <section>
        <TeamHero dict={t.hero} />
      </section>
      <section>
        <TeamGrid dict={t.grid} />
      </section>
      <section>
        <TeamCulture dict={t.culture} />
      </section>
      <section>
        <TeamCTA dict={t.cta} locale={locale} />
      </section>
    </main>
  );
}
