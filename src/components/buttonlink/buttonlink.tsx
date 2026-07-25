import Link from "next/link";

import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

import styles from "./Css.module.css";


type ButtonVariant = "primary" | "outline";
type ButtonSize = "medium" | "large";


interface ButtonLinkProps
  extends Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    "href"
  > {
  children: ReactNode;
  href: string;
  className?: string;
  fullWidth?: boolean;
  size?: ButtonSize;
  variant?: ButtonVariant;
}


interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
  size?: ButtonSize;
  variant?: ButtonVariant;
}


interface ButtonClassOptions {
  className?: string;
  fullWidth?: boolean;
  size?: ButtonSize;
  variant?: ButtonVariant;
}


function getButtonClasses({
  className,
  fullWidth = false,
  size = "large",
  variant = "primary",
}: ButtonClassOptions) {
  return [
    styles.button,
    styles[variant],
    styles[size],
    fullWidth ? styles.fullWidth : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");
}


export default function ButtonLink({
  children,
  className,
  fullWidth = false,
  href,
  size = "large",
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={getButtonClasses({
        className,
        fullWidth,
        size,
        variant,
      })}
      {...props}
    >
      {children}
    </Link>
  );
}


export function Button({
  children,
  className,
  fullWidth = false,
  size = "large",
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={getButtonClasses({
        className,
        fullWidth,
        size,
        variant,
      })}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}