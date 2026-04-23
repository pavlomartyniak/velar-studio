"use client";

import { usePathname, useRouter } from "next/navigation";
import { locales } from "../../../i18n/config";
import type { Locale } from "../../../i18n/config";
import clsx from "clsx";

interface Props {
  locale: Locale;
}

export default function LanguageSwitcher({ locale }: Props) {
  const pathname = usePathname();
  const router = useRouter();

  const switchTo = (newLocale: Locale) => {
    if (newLocale === locale) return;
    // Replace the current locale prefix with the new one
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/"));
  };

  return (
    <div
      className="flex items-center gap-0.5 rounded-[8px] bg-[#111113] border border-[#2A2A2E] p-[3px]"
      role="group"
      aria-label="Language switcher"
    >
      {locales.map((loc, i) => {
        const isActive = loc === locale;
        return (
          <button
            key={loc}
            onClick={() => switchTo(loc)}
            disabled={isActive}
            aria-label={`Switch to ${loc === "en" ? "English" : "Ukrainian"}`}
            aria-pressed={isActive}
            className={clsx(
              "relative px-2.5 py-1 rounded-[6px] text-[12px] font-medium tracking-wide uppercase transition-all duration-200",
              isActive
                ? "text-white bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] shadow-[0_0_12px_rgba(124,92,255,0.4)]"
                : "text-[#8A8A92] hover:text-white",
            )}
          >
            {loc}
          </button>
        );
      })}
    </div>
  );
}
