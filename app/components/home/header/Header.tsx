"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import NavLinks from "./NavLinks";
import LanguageSwitcher from "./LanguageSwitcher";
import type { Dictionary } from "../../../i18n/dictionaries";
import type { Locale } from "../../../i18n/config";

interface Props {
  dict: Dictionary;
  locale: Locale;
}

export default function Header({ dict, locale }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const nav = dict.nav;

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Close mobile menu on scroll
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const navLinks = [
    { href: `/${locale}/portfolio`, label: nav.portfolio },
    { href: `/${locale}/services`, label: nav.services },
    { href: `/${locale}/faq`, label: nav.faq },
    { href: `/${locale}/contacts`, label: nav.contacts },
    { href: `/${locale}/team`, label: nav.team },
  ];

  return (
    <header
      className={clsx(
        "fixed top-0 left-0 w-full z-50",
        "bg-[#0B0B0C]/70 backdrop-blur-md border-b border-[#1A1A1D]",
      )}
    >
      <div className="max-w-[1280px] mx-auto px-8 h-[80px] flex items-center justify-between">
        {/* LOGO */}
        <Link
          href={`/${locale}`}
          className="font-semibold text-[20px] text-white tracking-tight"
        >
          Velar
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden md:block">
          <NavLinks links={navLinks} />
        </div>

        {/* RIGHT SIDE: LANGUAGE SWITCHER + CTA + BURGER */}
        <div className="flex items-center gap-3">
          {/* Language Switcher — desktop */}
          <div className="hidden md:flex">
            <LanguageSwitcher locale={locale} />
          </div>

          {/* CTA */}
          <Link
            href={`/${locale}/contacts`}
            className="hidden md:inline-flex px-4 py-2 rounded-[10px] bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] text-white text-sm font-medium hover:shadow-[0_0_20px_rgba(124,92,255,0.35)] transition-all hover:scale-[1.03]"
          >
            {nav.cta}
          </Link>

          {/* BURGER */}
          <button
            onClick={() => setIsOpen((p) => !p)}
            className="md:hidden w-10 h-10 flex items-center justify-center"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <div className="space-y-1">
              <span
                className={clsx(
                  "block w-5 h-[2px] bg-white transition-all duration-300",
                  isOpen && "rotate-45 translate-y-[6px]",
                )}
              />
              <span
                className={clsx(
                  "block w-5 h-[2px] bg-white transition-all duration-300",
                  isOpen && "opacity-0",
                )}
              />
              <span
                className={clsx(
                  "block w-5 h-[2px] bg-white transition-all duration-300",
                  isOpen && "-rotate-45 -translate-y-[6px]",
                )}
              />
            </div>
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={clsx(
          "md:hidden absolute top-[80px] left-0 w-full bg-[#0B0B0C] border-t border-[#1A1A1D] overflow-hidden transition-all duration-300",
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="flex flex-col px-8 py-6 gap-6 text-[18px]">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-[#CFCFD2] hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}

          {/* Language switcher in mobile menu */}
          <div className="flex items-center gap-3 pt-2 border-t border-[#1A1A1D]">
            <span className="text-[#8A8A92] text-sm">Language:</span>
            <LanguageSwitcher locale={locale} />
          </div>

          <Link
            href={`/${locale}/contacts`}
            className="mt-2 px-4 py-3 rounded-[12px] bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] text-center text-white font-medium"
            onClick={() => setIsOpen(false)}
          >
            {nav.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}
