"use client";

import { ButtonProps } from "@/src/types";
import clsx from "clsx";

const sizeClasses = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export const Button = ({
  children,
  icon,
  iconPosition = "left",
  variant = "primary",
  outline = false,
  className = "",
  size = "md",
  onClick = () => {},
  type = "button",
  disabled = false,
  ...props
}: ButtonProps) => {
  const baseClasses =
    "px-8 py-4 rounded-lg text-lg flex items-center gap-2 font-semibold font-lato transition-all duration-200 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 cursor-pointer active:scale-[0.98]";

  /** HEX Colors */
  const primaryColor = outline
    ? "border border-[#2BA84A] text-[#2BA84A] bg-transparent hover:bg-[#2BA84A0F]"
    : "bg-[#2BA84A] hover:bg-[#24863D] text-white";

  const secondaryColor = outline
    ? "border border-white/60 text-white bg-white/5 backdrop-blur-xs hover:bg-white/20"
    : "bg-white text-black border border-gray-300 hover:bg-gray-100";

  const goldColor = outline
    ? "border border-[hsl(var(--gold))] text-[hsl(var(--gold))] bg-transparent hover:bg-[hsl(var(--gold)/0.1)]"
    : "bg-[hsl(var(--gold))] hover:bg-[hsl(var(--gold)/0.9)] text-white";

  const variantClasses =
    variant === "primary"
      ? primaryColor
      : variant === "gold"
      ? goldColor
      : secondaryColor;
  return (
    <button
      className={clsx(
        baseClasses,
        variantClasses,
        sizeClasses[size],
        className!
      )}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {icon && iconPosition === "left" && icon}
      {children}
      {icon && iconPosition === "right" && icon}
    </button>
  );
};
