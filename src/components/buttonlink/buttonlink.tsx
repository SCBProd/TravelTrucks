import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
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

function getButtonClasses({
  className,
  fullWidth = false,
  size = "large",
  variant = "primary",
}: Omit<ButtonLinkProps, "children" | "href">) {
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
  fullWidth,
  href,
  size,
  variant,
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