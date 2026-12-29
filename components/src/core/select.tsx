import * as RadixSelect from "@radix-ui/react-select";
import type { VariantProps } from "class-variance-authority";
import { ChevronDownIcon } from "lucide-react";
import { twMerge } from "tailwind-merge";

import { commonStylesButton, commonStylesCard } from "#common.js";

/**
 * @name Select
 *
 * Root managing the selected option and open state.
 */

export const Select = RadixSelect.Root;

/**
 * @name SelectValue
 *
 * Displays the selected option or placeholder.
 */

export const SelectValue = RadixSelect.Value;

/**
 * @name SelectPortal
 *
 * Portal for rendering select content outside its DOM position.
 */

export const SelectPortal = RadixSelect.Portal;

/**
 * @name SelectTrigger
 *
 * Styled control that opens the option list.
 *
 * Caveat: Intentionally omits the asChild prop.
 */

export const SelectTrigger = ({
  size,
  width,
  variant,
  destructive,
  disabled,
  ignoreSelected,
  className,
  children,
  ...p
}: Omit<RadixSelect.SelectTriggerProps, "asChild"> & VariantProps<typeof commonStylesButton>) => {
  return (
    <RadixSelect.Trigger
      {...{
        disabled,
        ...p,
      }}
      className={twMerge(
        commonStylesButton({ size, width, variant, destructive, disabled, ignoreSelected }),
        "group",
        className,
      )}
    >
      <span className="mr-6">{children}</span>
      <RadixSelect.Icon className="ml-auto size-4 shrink-0">
        <ChevronDownIcon className="size-full text-ui-fg-muted transition-transform duration-150 group-data-[state=open]:rotate-180" />
      </RadixSelect.Icon>
    </RadixSelect.Trigger>
  );
};

const classesSelectItem = "data-[state=unchecked]:text-ui-fg-muted";

/**
 * @name SelectItem
 *
 * Selectable option rendered inside the list.
 */

export const SelectItem = ({
  size,
  width,
  variant,
  destructive,
  className,
  children,
  ...p
}: RadixSelect.SelectItemProps & VariantProps<typeof commonStylesButton>) => {
  return (
    <RadixSelect.Item
      {...p}
      className={twMerge(
        commonStylesButton({
          size,
          width: width ?? "full",
          variant: variant ?? "ghost",
          destructive,
        }),
        classesSelectItem,
        className,
      )}
    >
      <RadixSelect.ItemText>{children}</RadixSelect.ItemText>
    </RadixSelect.Item>
  );
};

const classesSelectContent =
  "p-1 shadow-lg space-y-0.5 animate-in fade-in slide-in-from-top-2 duration-100 min-w-(--radix-select-trigger-width)";

/**
 * @name SelectContent
 *
 * Popup panel containing selectable options.
 */

export const SelectContent = ({ className, ...p }: RadixSelect.SelectContentProps) => {
  return (
    <RadixSelect.Content
      {...{ side: "bottom", position: "popper", sideOffset: 10, ...p }}
      className={twMerge(commonStylesCard({ shadow: true }), classesSelectContent, className)}
    />
  );
};
