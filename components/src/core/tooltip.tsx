import * as _Tooltip from "@radix-ui/react-tooltip";
import * as React from "react";
import { twMerge } from "tailwind-merge";

import { commonStylesCard } from "#common.js";

/**
 * @name Tooltip
 *
 * Root managing tooltip visibility and interaction.
 */

export const Tooltip = _Tooltip.Root;

/**
 * @name TooltipPortal
 *
 * Portal for rendering tooltip content outside its DOM position.
 */

export const TooltipPortal = _Tooltip.Portal;

/**
 * @name TooltipTrigger
 *
 * Element that activates its parent tooltip.
 */

export const TooltipTrigger = _Tooltip.Trigger;

/**
 * @name TooltipProvider
 *
 * Context provider configuring descendant tooltips.
 */

export const TooltipProvider = _Tooltip.Provider;

/**
 * @name TooltipContent
 *
 * Styled content panel for a tooltip.
 */

export const TooltipContent = ({
  className,
  ...p
}: React.ComponentProps<typeof _Tooltip.Content>) => {
  return (
    <_Tooltip.Content
      {...{ sideOffset: 10, ...p }}
      className={twMerge(
        commonStylesCard({ shadow: true }),
        "w-max animate-in px-2 py-1 text-center text-sm text-ui-fg fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
        className,
      )}
    />
  );
};
