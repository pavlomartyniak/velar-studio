"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

interface NavLink {
  href: string;
  label: string;
}

interface Props {
  links: NavLink[];
}

function isActive(pathname: string, href: string) {
  return pathname === href;
}

export default function NavLinks({ links }: Props) {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-8">
      {links.map((link) => {
        const active = isActive(pathname, link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            className={clsx(
              "relative text-[15px] transition-all duration-300",
              active
                ? "text-white font-medium"
                : "text-[#CFCFD2] hover:text-white",
            )}
          >
            {link.label}

            {/* ACTIVE INDICATOR */}
            <span
              className={clsx(
                "absolute left-0 -bottom-[8px] h-[2px] w-full rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] transition-all duration-300 origin-left",
                active ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0",
              )}
            />
          </Link>
        );
      })}
    </nav>
  );
}
