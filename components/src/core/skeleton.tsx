import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { twMerge } from "tailwind-merge";

import { commonSize } from "#common.js";

import type { AsChildProps } from "../common-types";

const stylesSkeleton = cva("animate-pulse bg-ui-bd", {
  variants: {
    size: {
      sm: commonSize.external.sm,
      md: commonSize.external.md,
    },
    variant: {
      form: "rounded-ui-form",
      card: "rounded-ui-card",
    },
  },
  defaultVariants: {
    size: "md",
    variant: "form",
  },
});

/**
 * @name Skeleton
 *
 * Pulsing placeholder with form or card styles and two sizes.
 */

export const Skeleton = ({
  size,
  variant,
  asChild,
  className,
  ...p
}: AsChildProps & React.ComponentProps<"div"> & VariantProps<typeof stylesSkeleton>) => {
  const Component = asChild ? Slot : "div";

  return (
    <Component
      {...{ role: "status", ...p }}
      className={twMerge(stylesSkeleton({ size, variant }), className)}
    />
  );
};
