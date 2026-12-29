import * as RadixTabs from "@radix-ui/react-tabs";
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

import { commonSize } from "#common.js";

/**
 * @name Tabs
 *
 * Root managing the selected tab.
 */

export const Tabs = RadixTabs.Root;

/**
 * @name TabsContent
 *
 * Panel associated with a tab trigger.
 */

export const TabsContent = RadixTabs.Content;

const stylesTabsList = "flex items-center gap-2 list-none rounded-ui-form bg-ui-form-bg-alt p-1";

/**
 * @name TabsList
 *
 * Group containing related tab triggers.
 */

export const TabsList = ({ className, ...p }: RadixTabs.TabsListProps) => {
  return <RadixTabs.List {...p} className={twMerge(stylesTabsList, className)} />;
};

const classesTabsTrigger = cva(
  [
    "rounded-ui-form",
    "text-ui-fg data-[state=active]:text-ui-fg [&>svg]:text-ui-fg-muted data-[state=active]:[&>svg]:text-ui-fg",
    "hover:bg-ui-form-bg-hvr active:bg-ui-form-bg-act data-[state=active]:bg-ui-card",
    "border-ui-form-bd",
  ],
  {
    variants: {
      size: {
        sm: [commonSize.text.sm, "h-6 min-w-6", "gap-2 px-2"],
        md: [commonSize.text.md, commonSize.external.md, "gap-3 px-2"],
      },
      disabled: {
        true: null,
        false: "cursor-pointer",
      },
    },
    defaultVariants: {
      size: "md",
      disabled: false,
    },
  },
);

/**
 * @name TabsTrigger
 *
 * Control that selects its associated tab panel.
 */

export const TabsTrigger = ({
  size,
  className,
  ...p
}: RadixTabs.TabsTriggerProps & VariantProps<typeof classesTabsTrigger>) => {
  return <RadixTabs.Trigger {...p} className={twMerge(classesTabsTrigger({ size }), className)} />;
};
