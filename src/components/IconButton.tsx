"use client";

import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: "sm" | "md";
};

export default function IconButton({
  children,
  size = "md",
  className,
  ...props
}: PropsWithChildren<IconButtonProps>) {
  const sizing = size === "sm" ? "p-1" : "p-2";
  return (
    <button
      {...props}
      className={`rounded-full border border-foreground/20 bg-background text-foreground shadow hover:border-foreground/40 focus:outline-none focus:ring-2 focus:ring-foreground/30 ${sizing} ${
        className ?? ""
      }`.trim()}
    >
      {children}
    </button>
  );
}
