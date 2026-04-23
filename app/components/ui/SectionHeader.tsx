import React from "react";
import clsx from "clsx";

interface Props {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export default function SectionHeader({
  title,
  subtitle,
  centered = false,
  className,
  as = "h2",
}: Props) {
  const Tag = as;

  return (
    <div className={clsx("max-w-[720px]", centered && "mx-auto text-center", className)}>
      <Tag
        className={clsx(
          "font-bold text-white leading-tight tracking-tight",
          as === "h1" ? "text-[44px] md:text-[64px]" : "text-[32px] md:text-[40px]"
        )}
      >
        {title}
      </Tag>
      {subtitle && (
        <p className="mt-4 text-[16px] md:text-[18px] text-[#CFCFD2] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
