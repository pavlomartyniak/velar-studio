import { getDictionary } from "../i18n/dictionaries";
import type { Locale } from "../i18n/config";
import FinalCTA from "../components/home/cta/FinalCTA";
import FeaturedWork from "../components/home/featured-work/FeaturedWork";
import Hero from "../components/home/hero/Hero";
import Process from "../components/home/process/Process";
import SocialProof from "../components/home/social-proof/SocialProof";

export default async function Home({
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
        <Hero dict={dict.home.hero} locale={locale} />
      </section>

      <section>
        <FeaturedWork dict={dict.home.featuredWork} locale={locale} />
      </section>

      <section>
        <Process dict={dict.home.process} />
      </section>

      <section>
        <SocialProof dict={dict.home.socialProof} />
      </section>

      <section>
        <FinalCTA dict={dict.home.cta} locale={locale} />
      </section>
    </main>
  );
}
