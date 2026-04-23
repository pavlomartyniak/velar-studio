import React from "react";
import clsx from "clsx";

interface Props {
  children: React.ReactNode;
  className?: string;
}

export default function Container({ children, className }: Props) {
  return (
    <div className={clsx("mx-auto max-w-[1280px] px-6 md:px-8", className)}>
      {children}
    </div>
  );
}
