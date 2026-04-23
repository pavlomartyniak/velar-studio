"use client";

import Link from "next/link";
import clsx from "clsx";
import { useEffect } from "react";
import { HiX } from "react-icons/hi";

interface Props {
  open: boolean;
  onClose: () => void;
}

const links = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/faq", label: "FAQ" },
  { href: "/contacts", label: "Contacts" },
];

export default function MobileMenu({ open, onClose }: Props) {
  // prevent body scroll
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div
      className={clsx(
        "fixed inset-0 z-50 transition-all duration-300 md:hidden",
        open
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none",
      )}
    >
      {/* overlay */}
      <div onClick={onClose} className="absolute inset-0 bg-black/50" />

      {/* panel */}
      <div
        className={clsx(
          "absolute top-0 left-0 w-full h-full bg-[#0B0B0C] px-6 pt-24 pb-10 flex flex-col justify-between transform transition-transform duration-300",
          open ? "translate-y-0" : "-translate-y-10",
        )}
      >
        {/* close */}
        <button
          aria-label="Close menu"
          onClick={onClose}
          className="absolute top-6 right-6 text-white text-3xl"
        >
          <HiX />
        </button>

        {/* links */}
        <div className="flex flex-col gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="text-white text-[28px] font-semibold"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="border-t border-[#1A1A1D] pt-6">
          <a
            href="/contacts"
            className="w-full flex items-center justify-center text-white text-lg font-semibold py-5 rounded-[12px] bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] transition-transform duration-200 active:scale-[0.97]"
          >
            Get a quote
          </a>
        </div>
      </div>
    </div>
  );
}
