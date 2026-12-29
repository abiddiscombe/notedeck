import { Slot } from "@radix-ui/react-slot";
import type { VariantProps } from "class-variance-authority";
import type * as React from "react";
import { twMerge } from "tailwind-merge";

import { commonStylesIcon } from "#common.js";

/**
 * @name Icon
 *
 * Sized slot for rendering icon elements.
 */

export const Icon = ({
  size,
  className,
  ...p
}: React.ComponentProps<typeof Slot> & VariantProps<typeof commonStylesIcon>) => {
  return <Slot {...p} className={twMerge(commonStylesIcon({ size }), className)} />;
};
