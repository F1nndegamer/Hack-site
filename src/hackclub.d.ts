import type { DetailedHTMLProps, HTMLAttributes } from "react";

type HcElementProps<P extends object> = DetailedHTMLProps<
  HTMLAttributes<HTMLElement>,
  HTMLElement
> &
  P;

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "hc-nav": HcElementProps<{
        sticky?: boolean;
        invert?: boolean;
        label?: string;
      }>;

      "hc-nav-menu": HcElementProps<{
        label: string;
        align?: "start" | "end";
      }>;

      "hc-button": HcElementProps<{
        slot?: string;
        size?: "sm" | "md" | "lg";
        variant?: "primary" | "red" | "secondary" | "outline" | "ghost";
        href?: string;
        type?: "submit" | "reset" | "button";
        arrow?: boolean;
        disabled?: boolean;
      }>;

      "hc-footer": HcElementProps<{
        "logo-href"?: string;
      }>;

      "hc-footer-column": HcElementProps<{
        heading: string;
      }>;

      "hc-card": HcElementProps<{
        variant?: "surface" | "raised" | "outline" | "image" | "ink";
        href?: string;
        image?: string;
        interactive?: boolean;
      }>;

      "hc-section": HcElementProps<{
        tone?: "default" | "surface" | "ink" | "wash" | "grid";
        compact?: boolean;
        bleed?: boolean;
      }>;
      "hc-container": HcElementProps<{
        size?: "default" | "prose" | "full";
      }>;
      "hc-kicker": HcElementProps<{
        color?: "red" | "muted" | "inherit";
      }>;
      "hc-heading": HcElementProps<{
        level?: number;
        size?: "display" | "title" | "heading" | "xl" | "lg" | "body";
      }>;
      "hc-gradient-text": HcElementProps<{
        variant?: "brand" | "deep" | "rainbow";
        still?: boolean;
      }>;
      "hc-badge": HcElementProps<{
        color?:
          | "red"
          | "orange"
          | "yellow"
          | "green"
          | "cyan"
          | "blue"
          | "purple"
          | "muted"
          | "ink";
        variant?: "solid" | "soft" | "outline";
        pulse?: boolean;
      }>;
    }
  }
}
