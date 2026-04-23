import React from "react";
import Link from "next/link";
import clsx from "clsx";

interface Props {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
}

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className,
}: Props) {
  const baseStyles =
    "inline-flex items-center justify-center px-7 py-4 font-semibold rounded-[12px] transition-all duration-200 active:scale-[0.97] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0B0B0C]";

  const variants = {
    primary:
      "relative text-white bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] hover:scale-[1.03] focus:ring-[#7C5CFF]",
    secondary:
      "text-white border border-[#2A2A2E] hover:bg-[#1A1A1D] focus:ring-[#2A2A2E]",
  };

  const buttonClasses = clsx(baseStyles, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={buttonClasses}>
        {variant === "primary" && (
          <>
            <span className="relative z-10">{children}</span>
            <span className="absolute inset-0 rounded-[12px] opacity-0 hover:opacity-100 transition-opacity duration-300 blur-xl bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF]" />
          </>
        )}
        {variant === "secondary" && children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={buttonClasses}>
      {variant === "primary" && (
        <>
          <span className="relative z-10">{children}</span>
          <span className="absolute inset-0 rounded-[12px] opacity-0 hover:opacity-100 transition-opacity duration-300 blur-xl bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF]" />
        </>
      )}
      {variant === "secondary" && children}
    </button>
  );
}
