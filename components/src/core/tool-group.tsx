import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { twMerge } from "tailwind-merge";

import type { AsChildProps } from "../common-types";

const stylesToolGroup = cva("flex gap-2", {
  variants: {
    axis: {
      x: "flex-row items-center",
      y: "flex-col items-stretch",
    },
  },
  defaultVariants: {
    axis: "x",
  },
});

/**
 * @name ToolGroup
 *
 * Groups related controls along a chosen axis.
 */

export const ToolGroup = ({
  asChild,
  axis,
  className,
  ...p
}: AsChildProps & React.ComponentProps<"div"> & VariantProps<typeof stylesToolGroup>) => {
  const Component = asChild ? Slot : "div";

  return <Component {...p} className={twMerge(stylesToolGroup({ axis }), className)} />;
};
