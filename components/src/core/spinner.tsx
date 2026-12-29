import { Slot } from "@radix-ui/react-slot";
import type { VariantProps } from "class-variance-authority";
import type * as React from "react";
import { twMerge } from "tailwind-merge";

import { commonStylesSpinner } from "#common.js";

import type { AsChildProps } from "../common-types";

/**
 * @name Spinner
 *
 * Loading indicator with small and medium sizes.
 */

export const Spinner = ({
  size,
  asChild,
  className,
  ...p
}: AsChildProps & React.ComponentProps<"div"> & VariantProps<typeof commonStylesSpinner>) => {
  const Component = asChild ? Slot : "div";

  return (
    <Component
      {...{
        role: "status",
        "aria-label": "Loading",
        ...p,
      }}
      className={twMerge(commonStylesSpinner({ size }), className)}
    />
  );
};
