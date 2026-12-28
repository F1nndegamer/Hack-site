import type { HTMLAttributes } from "react";

type HcElementProps<P extends object> = HTMLAttributes<HTMLElement> & P;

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
      }>;

      "hc-footer": HcElementProps<{
        "logo-href"?: string;
      }>;

      "hc-footer-column": HcElementProps<{
        heading: string;
      }>;
    }
  }
}
