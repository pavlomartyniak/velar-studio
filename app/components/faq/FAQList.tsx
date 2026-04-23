"use client";

import { useState } from "react";
import Link from "next/link";
import FAQItem from "./FAQItem";
import type { Locale } from "../../i18n/config";
import Container from "@/app/components/ui/Container";

interface FAQItemType {
  id: string;
  question: string;
  answer: string;
}

interface Props {
  dict: {
    items: FAQItemType[];
    list: {
      stillHaveQuestions: string;
      contactUsLink: string;
    };
  };
  locale: Locale;
}

export default function FAQList({ dict, locale }: Props) {
  const [activeId, setActiveId] = useState<string | null>(
    dict.items[0]?.id ?? null,
  );

  const handleToggle = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full bg-[#0B0B0C] pb-[120px]">
      <Container className="max-w-[900px]">
        <div className="flex flex-col gap-4">
          {dict.items.map((item) => (
            <FAQItem
              key={item.id}
              question={item.question}
              answer={item.answer}
              isOpen={activeId === item.id}
              onClick={() => handleToggle(item.id)}
            />
          ))}
        </div>

        {/* SUPPORT */}
        <div className="mt-16 text-center">
          <p className="text-[#8A8A92] text-[14px]">
            {dict.list.stillHaveQuestions}
          </p>

          <Link
            href={`/${locale}/contacts`}
            className="inline-block mt-3 text-[#CFCFD2] hover:text-white transition"
          >
            {dict.list.contactUsLink}
          </Link>
        </div>
      </Container>
    </section>
  );
}
