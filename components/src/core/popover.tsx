import * as RadixPopover from "@radix-ui/react-popover";
import { cva } from "class-variance-authority";
import * as React from "react";
import { twMerge } from "tailwind-merge";

import { commonStylesCard } from "#common.js";

/**
 * @name Popover
 *
 * Root managing popover open state.
 */

export const Popover = RadixPopover.Root;

/**
 * @name PopoverClose
 *
 * Control that closes its parent popover.
 */

export const PopoverClose = RadixPopover.Close;

/**
 * @name PopoverPortal
 *
 * Portal for rendering popover content outside its DOM position.
 */

export const PopoverPortal = RadixPopover.Portal;

/**
 * @name PopoverTrigger
 *
 * Control that toggles its parent popover.
 */

export const PopoverTrigger = RadixPopover.Trigger;

const stylesPopoverContent = cva(
  "min-w-(--radix-popover-trigger-width) animate-in p-1 shadow duration-100 fade-in",
  {
    variants: {
      side: {
        top: "slide-in-from-bottom-2",
        left: "slide-in-from-right-2",
        right: "slide-in-from-left-2",
        bottom: "slide-in-from-top-2",
      },
    },
  },
);

/**
 * @name PopoverContent
 *
 * Positioned popover panel with shared card styling.
 */

export const PopoverContent = ({
  side,
  className,
  ...p
}: React.ComponentProps<typeof RadixPopover.Content>) => {
  return (
    <RadixPopover.Content
      {...{ align: "start", position: "popper", sideOffset: 10, ...p }}
      className={twMerge(commonStylesCard(), stylesPopoverContent({ side }), className)}
    />
  );
};
