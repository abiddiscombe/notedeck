import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { twMerge } from "tailwind-merge";

import { commonSize } from "#common.js";

import type { AsChildProps } from "../common-types";

const stylesAvatar = cva("grid w-fit place-items-center", {
  variants: {
    size: {
      sm: [commonSize.text.sm, commonSize.external.sm],
      md: [commonSize.text.md, commonSize.external.md],
    },
    shape: {
      square: "rounded-lg",
      circle: "rounded-full",
    },
    color: {
      accent: "bg-ui-accent-bg text-white",
      neutral: "bg-ui-form-bg-alt text-ui-fg",
    },
    internal: {
      true: null,
      false: null,
    },
  },
  defaultVariants: {
    size: "md",
    shape: "circle",
    color: "accent",
    internal: false,
  },
  compoundVariants: [
    {
      size: "sm",
      internal: true,
      className: [commonSize.internal.sm],
    },
    {
      size: "md",
      internal: true,
      className: commonSize.internal.md,
    },
    {
      size: "sm",
      internal: false,
      className: commonSize.external.sm,
    },
    {
      size: "md",
      internal: false,
      className: commonSize.external.md,
    },
  ],
});

/**
 * @name Avatar
 *
 * User or entity marker with size, shape, and color variants.
 */

export const Avatar = ({
  asChild,
  size,
  shape,
  color,
  internal,
  className,
  ...p
}: AsChildProps & React.ComponentProps<"div"> & VariantProps<typeof stylesAvatar>) => {
  const Component = asChild ? Slot : "div";
  return (
    <Component
      {...p}
      className={twMerge(stylesAvatar({ size, shape, color, internal }), className)}
    />
  );
};
