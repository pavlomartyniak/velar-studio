import React from "react";
import clsx from "clsx";

interface Props {
  children: React.ReactNode;
  className?: string;
}

export default function GradientText({ children, className }: Props) {
  return (
    <span
      className={clsx(
        "bg-gradient-to-r from-[#7C5CFF] to-[#00D1FF] bg-clip-text text-transparent font-semibold",
        className
      )}
    >
      {children}
    </span>
  );
}
