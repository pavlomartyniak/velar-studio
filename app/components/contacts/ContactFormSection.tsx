import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

interface Props {
  dict: {
    form: {
      title: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      projectTypePlaceholder: string;
      budgetPlaceholder: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      success: string;
      projectTypes: { saas: string; ecommerce: string; landingPage: string; webApp: string };
      budgets: { tier1: string; tier2: string; tier3: string; tier4: string };
    };
    info: {
      title: string;
      steps: string[];
      note: string;
    };
  };
}

export default function ContactFormSection({ dict }: Props) {
  return (
    <section className="w-full bg-[#0B0B0C] py-24 px-6">
      <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 gap-12">
        <ContactForm dict={dict.form} />
        <ContactInfo dict={dict.info} />
      </div>
    </section>
  );
}
