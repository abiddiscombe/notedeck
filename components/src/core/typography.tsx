import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { twMerge } from "tailwind-merge";

import type { AsChildProps } from "../common-types";

const classesTypography = cva("", {
  variants: {
    noSize: {
      true: null,
      false: null,
    },
    variant: {
      h1: "font-medium text-ui-fg-title",
      h2: "font-medium text-ui-fg-title",
      h3: "font-medium text-ui-fg-title",
      body: "text-ui-fg",
      muted: "text-ui-fg-muted",
    },
  },
  defaultVariants: {
    noSize: false,
    variant: "body",
  },
  compoundVariants: [
    {
      noSize: false,
      variant: "h1",
      className: "text-2xl",
    },
    {
      noSize: false,
      variant: "h2",
      className: "text-xl",
    },
    {
      noSize: false,
      variant: "h3",
      className: "text-base",
    },
  ],
});

/**
 * @name Typography
 *
 * Text with semantic heading, body, and muted variants.
 */

export const Typography = ({
  variant,
  noSize,
  asChild,
  className,
  ...p
}: AsChildProps & React.ComponentProps<"h1"> & VariantProps<typeof classesTypography>) => {
  const Component = asChild
    ? Slot
    : variant === "h1"
      ? "h1"
      : variant === "h2"
        ? "h2"
        : variant === "h3"
          ? "h3"
          : "p";

  return (
    <Component {...p} className={twMerge(classesTypography({ variant, noSize }), className)} />
  );
};
