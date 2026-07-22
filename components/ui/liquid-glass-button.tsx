"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const liquidButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[color,box-shadow,transform] disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:ring-2 focus-visible:ring-gold/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0C0A]",
  {
    variants: {
      variant: {
        // Editorial primary — army green wash with gold hairline
        default:
          "bg-army-dark text-white border border-gold/30 shadow-[0_2px_0_rgba(212,175,55,0.15),inset_0_1px_0_rgba(212,175,55,0.18)] hover:bg-army-light hover:border-gold/60 hover:-translate-y-px",
        // Subtle ghost — useful inside cards
        ghost:
          "bg-transparent text-white/80 border border-white/10 hover:bg-white/5 hover:text-white hover:border-white/20",
        // Outlined gold hairline
        outline:
          "bg-transparent text-gold-light border border-gold/40 hover:bg-gold/10 hover:text-gold",
        // Danger / destructive
        destructive: "bg-red-700 text-white border border-red-500/40 hover:bg-red-600",
      },
      size: {
        default: "h-10 px-5",
        sm: "h-8 px-4 text-xs",
        lg: "h-11 px-7 text-sm",
        xl: "h-12 px-8 text-sm",
        xxl: "h-14 px-10 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface LiquidButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof liquidButtonVariants> {
  asChild?: boolean;
  href?: string;
}

const LiquidButton = React.forwardRef<HTMLButtonElement, LiquidButtonProps>(
  (
    { className, variant, size, asChild = false, href, children, ...props },
    ref
  ) => {
    const classes = cn(liquidButtonVariants({ variant, size, className }));

    if (asChild && href) {
      return (
        <a href={href} className={classes} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
          {children}
        </a>
      );
    }

    if (asChild) {
      // Render as a span so it can be nested without breaking button-in-button
      return (
        <span className={classes} ref={ref as React.Ref<HTMLSpanElement>} {...(props as React.HTMLAttributes<HTMLSpanElement>)}>
          {children}
        </span>
      );
    }

    return (
      <button className={classes} ref={ref} {...props}>
        {children}
      </button>
    );
  }
);
LiquidButton.displayName = "LiquidButton";

// Standard button — same surface, no asChild complexity
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:ring-2 focus-visible:ring-gold/40",
  {
    variants: {
      variant: {
        default:
          "bg-army-dark text-white border border-gold/30 hover:bg-army-light hover:border-gold/60",
        outline:
          "bg-transparent text-white/80 border border-white/15 hover:bg-white/5 hover:text-white",
        ghost: "bg-transparent text-white/70 hover:bg-white/5 hover:text-white",
      },
      size: {
        default: "h-10 px-5",
        sm: "h-8 px-4 text-xs",
        lg: "h-11 px-7",
        xl: "h-12 px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { LiquidButton, Button };
