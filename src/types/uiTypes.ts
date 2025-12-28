import { ReactNode } from "react";

// sectionIndicator types
export interface SectionIndicatorProps {
  number: string;
  title: string;
  color?: string;
}

// Card types
export interface CardProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "white";
  className?: string;
}

// button types
export interface ButtonProps {
  children?: ReactNode;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  variant?: "primary" | "secondary" | "gold";
  outline?: boolean;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
}

// navbar types
export type NavItem =
  | {
      type: "link";
      label: string;
      path: string;
    }
  | {
      type: "group";
      title: string;
      items: {
        label: string;
        path: string;
      }[];
    };