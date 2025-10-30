"use client";

import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  PropsWithChildren,
} from "react";

type CommonProps = {
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
type ButtonLinkProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

function baseClasses(variant: NonNullable<CommonProps["variant"]>): string {
  const common =
    "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-foreground/30";
  const variants = {
    primary: "bg-green-700 text-white hover:bg-green-800",
    secondary:
      "border border-foreground/20 bg-background text-foreground hover:border-foreground/40",
    ghost: "text-foreground/80 hover:text-foreground",
  } as const;
  return `${common} ${variants[variant]}`;
}

export function Button({
  children,
  variant = "primary",
  className,
  ...props
}: PropsWithChildren<ButtonProps>) {
  return (
    <button
      {...props}
      className={`${baseClasses(variant)} ${className ?? ""}`.trim()}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  children,
  variant = "primary",
  className,
  href,
  ...props
}: PropsWithChildren<ButtonLinkProps>) {
  return (
    <Link
      href={href}
      {...(props as any)}
      className={`${baseClasses(variant)} ${className ?? ""}`.trim()}
    >
      {children}
    </Link>
  );
}

export default Button;
