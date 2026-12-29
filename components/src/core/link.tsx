import { Slot } from "@radix-ui/react-slot";
import * as React from "react";
import { twMerge } from "tailwind-merge";

import type { AsChildProps } from "../common-types";

const stylesLink =
  "decoration-ui-fg-muted underline underline-offset-2 hover:decoration-2 hover:decoration-ui-fg active:decoration-3";

/**
 * @name Link
 *
 * Styled anchor supporting slotted elements.
 */

export const Link = ({ asChild, className, ...p }: AsChildProps & React.ComponentProps<"a">) => {
  const Component = asChild ? Slot : "a";

  return <Component {...p} className={twMerge(stylesLink, className)} />;
};
