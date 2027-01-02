import { Slot, Slottable } from "@radix-ui/react-slot";
import { type VariantProps } from "class-variance-authority";
import * as React from "react";
import { twMerge } from "tailwind-merge";

import { commonStylesButton, commonStylesIcon, commonStylesSpinner } from "#common.js";

import type { AsChildProps } from "../common-types";

/**
 * @name Button
 *
 * Action control with variants and optional icon or working state.
 */

export const Button = ({
  icon: Icon,
  iconClassName,
  type,
  size,
  width,
  variant,
  destructive,
  working,
  asChild,
  disabled,
  children,
  className,
  ignoreSelected,
  ...p
}: AsChildProps &
  React.ComponentProps<"button"> &
  VariantProps<typeof commonStylesButton> & {
    icon?: React.ComponentType<{ className?: string }>;
    iconClassName?: string;
    working?: boolean;
  }) => {
  const Component = asChild ? Slot : "button";

  const slottedContent =
    asChild && React.isValidElement<{ children?: React.ReactNode }>(children)
      ? children.props.children
      : children;

  const hasContent = React.Children.count(slottedContent) > 0;

  return (
    <Component
      {...{
        "aria-busy": working,
        ...(asChild && type === undefined
          ? {}
          : {
              type: type ?? "button",
            }),
        ...(working || disabled
          ? {
              disabled: true,
              "aria-disabled": true,
            }
          : {}),
        ...p,
      }}

      className={twMerge(
        commonStylesButton({
          size,
          width,
          variant,
          destructive,
          disabled: disabled || working,
          ignoreSelected,
        }),

        /** Icon Only (Square Override) */
        !hasContent && Boolean(Icon || working) && "justify-center px-0",

        className,
      )}
    >
      {Icon &&
        (!working ? (
          <Icon className={commonStylesIcon({ size })} />
        ) : (
          <span
            className={twMerge(commonStylesSpinner({ size }), iconClassName, "border-r-current")}
          />
        ))}

      {asChild ? <Slottable>{children}</Slottable> : children}
    </Component>
  );
};

Button.displayName = "Button";
