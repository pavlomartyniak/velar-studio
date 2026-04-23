import React from "react";
import clsx from "clsx";

interface Props {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className }: Props) {
  return (
    <div
      className={clsx(
        "bg-[#111113] border border-[#1A1A1D] rounded-[24px] overflow-hidden",
        "transition-all duration-300 hover:border-[#2A2A2E] hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]",
        className
      )}
    >
      {children}
    </div>
  );
}
