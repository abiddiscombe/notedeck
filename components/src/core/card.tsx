import { Slot, Slottable } from "@radix-ui/react-slot";
import { type VariantProps } from "class-variance-authority";
import React from "react";
import { twMerge } from "tailwind-merge";

import { commonStylesCard } from "#common.js";

import type { AsChildProps } from "../common-types";

/**
 * @name Card
 *
 * Bordered surface with optional shadow and slotted content.
 */

export const Card = ({
  shadow,
  children,
  asChild,
  className,
  ...p
}: AsChildProps & React.ComponentProps<"div"> & VariantProps<typeof commonStylesCard>) => {
  const Component = asChild ? Slot : "div";

  return (
    <Component
      {...p}
      className={twMerge(commonStylesCard({ shadow }), "overflow-hidden", className)}
    >
      {asChild ? <Slottable>{children}</Slottable> : children}
    </Component>
  );
};
