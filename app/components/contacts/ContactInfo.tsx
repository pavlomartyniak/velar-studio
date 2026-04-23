import SectionHeader from "@/app/components/ui/SectionHeader";

interface Props {
  dict: {
    title: string;
    steps: string[];
    note: string;
  };
}

export default function ContactInfo({ dict }: Props) {
  return (
    <div className="flex flex-col justify-center space-y-6">
      <SectionHeader title={dict.title} />

      <ul className="space-y-3 text-[#CFCFD2]">
        {dict.steps.map((step, i) => (
          <li key={i}>• {step}</li>
        ))}
      </ul>

      <p className="text-[#8A8A92] text-sm">{dict.note}</p>
    </div>
  );
}
