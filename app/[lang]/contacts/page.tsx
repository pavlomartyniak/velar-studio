import { getDictionary } from "../../i18n/dictionaries";
import type { Locale } from "../../i18n/config";
import ContactFormSection from "../../components/contacts/ContactFormSection";
import ContactHero from "../../components/contacts/ContactHero";

export default async function ContactsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <main className="flex flex-col bg-[#0B0B0C] text-white">
      <section>
        <ContactHero dict={dict.contacts.hero} />
      </section>
      <section>
        <ContactFormSection dict={dict.contacts} />
      </section>
    </main>
  );
}
