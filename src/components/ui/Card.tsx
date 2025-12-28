"use client";

import clsx from "clsx";
import { CardProps } from "@/src/types";

export const Card = ({
  children,
  variant = "primary",
  className = "",
}: CardProps) => {
  const baseClasses =
    "rounded-3xl group p-3 sm:p-6 lg:p-8 pb-0  relative transition-all duration-700 transform opacity-100 translate-y-0";

  const decorations =
    variant === "primary" ? (
      <>
        <div className="absolute top-0 right-0 w-full h-full bg-[#C5A059]/10 group-hover:border group-hover:border-[#C5A059]/70 rounded-3xl"></div>
      </>
    ) : null;

  return (
    <div className={clsx(baseClasses, className)}>
      {decorations}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
