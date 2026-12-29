import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { twMerge } from "tailwind-merge";

import { commonSize } from "#common.js";

const stylesInputText = cva(
  "block w-full rounded-ui-form border border-ui-form-bd bg-ui-form-bg text-ui-fg placeholder:text-ui-fg-muted hover:border-ui-form-bd-hvr focus:border-ui-form-bd-fcs focus:outline-none",
  {
    variants: {
      size: {
        sm: [commonSize.text.sm, commonSize.external.sm, "px-1 py-1"],
        md: [commonSize.text.md, commonSize.external.md, "px-2 py-1"],
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

/**
 * @name InputText
 *
 * Text input with shared small and medium sizing.
 */

export const InputText = ({
  size,
  className,
  ...p
}: React.ComponentProps<"input"> & VariantProps<typeof stylesInputText>) => {
  return (
    <input
      {...{
        type: "text",
        ...p,
      }}
      className={twMerge(stylesInputText({ size }), className)}
    />
  );
};
