import * as RadixLabel from "@radix-ui/react-label";
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

const stylesLabel = cva("block text-sm text-ui-fg-muted", {
  variants: {
    size: {
      sm: "py-1 pb-1",
      md: "px-2 pb-1.5",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

/**
 * @name Label
 *
 * Form label with muted styling and two size options.
 */

export const Label = ({
  size,
  className,
  ...p
}: RadixLabel.LabelProps & VariantProps<typeof stylesLabel>) => {
  return <RadixLabel.Root {...p} className={twMerge(stylesLabel({ size }), className)} />;
};
