// components/ui/Button.tsx

import { Children, forwardRef, isValidElement, type ReactNode } from "react";
import { Pressable, View, type PressableProps } from "react-native";
import clsx from "clsx";
import { Text } from "@/components/ui/Text";
import { IconToneContext, type Tone } from "@/components/ui/Icon";
import { BRAND } from "@/lib/theme";

export type ButtonVariant = "primary" | "inverse" | "secondary" | "ghost" | "gold" | "danger";
type Size = "sm" | "md" | "lg" | "icon";

// Same button language as the web (components/ui/Button.tsx):
//   primary   — solid brand rose: the one commit action on a screen
//   inverse   — white-on-dark / black-on-light: "Play", the hero action
//   secondary — translucent tint, reads on surfaces and over artwork
//   ghost     — text-only
//   gold      — coins / VIP purchase
//   danger    — destructive confirm
const variants: Record<ButtonVariant, { box: string; text: string; tone: Tone | string }> = {
  primary: { box: "bg-pink", text: "text-white", tone: "white" },
  inverse: { box: "bg-text", text: "text-bg", tone: "bg" },
  secondary: { box: "bg-text/10", text: "text-text", tone: "text" },
  ghost: { box: "bg-transparent", text: "text-text", tone: "text" },
  gold: { box: "bg-gold", text: "text-[rgb(24,18,6)]", tone: "rgb(24,18,6)" },
  danger: { box: "bg-crimson", text: "text-white", tone: "white" },
};

const sizes: Record<Size, { box: string; text: string }> = {
  sm: { box: "h-9 px-4 gap-1.5", text: "text-subhead" },
  md: { box: "h-11 px-5 gap-2", text: "text-body" },
  lg: { box: "h-12 px-6 gap-2", text: "text-body" },
  icon: { box: "h-11 w-11 p-0", text: "text-body" },
};

const glow = {
  primary: { shadowColor: BRAND.accent, shadowOpacity: 0.45, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 5 },
  gold: { shadowColor: BRAND.gold, shadowOpacity: 0.4, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 4 },
} as const;

// Text-style classes that are sizes/alignment, not colours.
const NON_COLOR_TEXT =
  /(^|\s)text-(?!\[?\d|micro\b|caption\b|footnote\b|subhead\b|callout\b|body\b|headline\b|title-|display|left\b|center\b|right\b)/;

export interface ButtonProps extends Omit<PressableProps, "children"> {
  variant?: ButtonVariant;
  size?: Size;
  className?: string;
  textClassName?: string;
  children?: ReactNode;
}

export const Button = forwardRef<View, ButtonProps>(
  ({ className, textClassName, variant = "primary", size = "md", disabled, style, children, ...props }, ref) => {
    const v = variants[variant];
    const s = sizes[size];

    // A caller-supplied text color (e.g. `text-crimson`) replaces the
    // variant's own, rather than fighting it in the generated stylesheet.
    const overridesColor = !!textClassName && NON_COLOR_TEXT.test(textClassName);

    const content = Children.map(children, (child) =>
      typeof child === "string" || typeof child === "number" ? (
        <Text className={clsx("font-semibold", s.text, !overridesColor && v.text, textClassName)}>{child}</Text>
      ) : isValidElement(child) || child == null ? (
        child
      ) : (
        child
      )
    );

    return (
      <Pressable
        ref={ref}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityState={{ disabled: !!disabled }}
        className={clsx(
          "shrink-0 flex-row items-center justify-center rounded-full",
          v.box,
          s.box,
          disabled && "opacity-40",
          className
        )}
        style={(state) => [
          !disabled && variant in glow ? glow[variant as keyof typeof glow] : null,
          state.pressed && !disabled ? { transform: [{ scale: 0.97 }], opacity: 0.9 } : null,
          typeof style === "function" ? style(state) : style,
        ]}
        {...props}
      >
        <IconToneContext.Provider value={v.tone as Tone}>{content}</IconToneContext.Provider>
      </Pressable>
    );
  }
);
Button.displayName = "Button";
