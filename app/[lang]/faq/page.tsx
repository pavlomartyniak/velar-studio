import { getDictionary } from "../../i18n/dictionaries";
import type { Locale } from "../../i18n/config";
import FAQCTA from "../../components/faq/FAQCTA";
import FAQHero from "../../components/faq/FAQHero";
import FAQList from "../../components/faq/FAQList";

export default async function FAQPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as Locale;
  const dict = await getDictionary(locale);

  return (
    <main className="flex flex-col bg-[#0B0B0C] text-white">
      <section>
        <FAQHero dict={dict.faq.hero} locale={locale} />
      </section>
      <section>
        <FAQList dict={dict.faq} locale={locale} />
      </section>
      <section>
        <FAQCTA dict={dict.faq.cta} locale={locale} />
      </section>
    </main>
  );
}
