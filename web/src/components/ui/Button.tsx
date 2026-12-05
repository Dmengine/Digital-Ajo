import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";

export type ButtonVariant = "primary" | "line" | "soft" | "ok" | "gold" | "text" | "white" | "chip";
export type ButtonSize = "l" | "m";

const VARIANT: Record<ButtonVariant, string> = {
  primary: "bg-indigo text-on-indigo shadow-[0_6px_16px_-8px_rgba(30,42,110,.7)] hover:brightness-[1.12]",
  line: "bg-card text-ink shadow-[inset_0_0_0_1.5px_var(--line)] hover:bg-sunk",
  soft: "bg-indigo-soft text-indigo-text hover:brightness-[0.97]",
  ok: "bg-ok text-white hover:brightness-[1.08]",
  gold: "bg-gold text-on-gold hover:brightness-[1.05]",
  text: "text-indigo-text !h-auto !px-0 hover:underline",
  // For use on adire (indigo) surfaces.
  white: "bg-white text-[#1E2A6E] hover:brightness-[0.96]",
  chip: "bg-white/15 text-white hover:bg-white/25",
};

const SIZE: Record<ButtonSize, string> = {
  l: "h-[54px] px-[22px] text-base rounded-[14px] [&_svg]:size-[18px]",
  m: "h-[38px] px-3.5 text-sm rounded-[11px] [&_svg]:size-[18px]",
};

export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "m", block = false, extra = "") {
  return [
    "inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap",
    "transition-[transform,filter] duration-150 active:scale-[.98] disabled:opacity-60 disabled:pointer-events-none",
    VARIANT[variant],
    SIZE[size],
    block ? "w-full" : "",
    extra,
  ].join(" ");
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
  icon?: ReactNode;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "m", block, icon, className = "", children, type = "button", ...rest },
  ref
) {
  return (
    <button ref={ref} type={type} className={buttonClass(variant, size, block, className)} {...rest}>
      {icon}
      {children}
    </button>
  );
});

export function ButtonLink({
  variant = "primary",
  size = "m",
  block,
  icon,
  className = "",
  children,
  ...rest
}: LinkProps & { variant?: ButtonVariant; size?: ButtonSize; block?: boolean; icon?: ReactNode }) {
  return (
    <Link className={buttonClass(variant, size, block, `no-underline ${className}`)} {...rest}>
      {icon}
      {children}
    </Link>
  );
}
