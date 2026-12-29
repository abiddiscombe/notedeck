import * as RadixDialog from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { twMerge } from "tailwind-merge";

/**
 * @name Dialog
 *
 * Modal dialog root managing open state.
 */

export const Dialog = RadixDialog.Root;

/**
 * @name DialogClose
 *
 * Control that closes its parent dialog.
 */

export const DialogClose = RadixDialog.Close;

/**
 * @name DialogPortal
 *
 * Portal for rendering dialog content outside its DOM position.
 */

export const DialogPortal = RadixDialog.Portal;

/**
 * @name DialogTrigger
 *
 * Control that opens its parent dialog.
 */

export const DialogTrigger = RadixDialog.Trigger;

/**
 * @name DialogTitle
 *
 * Accessible title for a dialog.
 */

export const DialogTitle = ({ className, ...p }: RadixDialog.DialogTitleProps) => {
  return <RadixDialog.Title {...p} className={twMerge("text-lg", className)} />;
};

/**
 * @name DialogDescription
 *
 * Accessible supporting text for a dialog.
 */

export const DialogDescription = ({ className, ...p }: RadixDialog.DialogDescriptionProps) => {
  return <RadixDialog.Description {...p} className={twMerge("pb-4", className)} />;
};

const stylesDialogOverlay =
  "animate-in duration-50 fade-in top-0 absolute z-50 grid h-dvh w-full bg-ui-bd/40 backdrop-blur-xs";

/**
 * @name DialogOverlay
 *
 * Full-screen backdrop behind dialog content.
 */

export const DialogOverlay = ({ className, ...p }: RadixDialog.DialogOverlayProps) => {
  return <RadixDialog.Overlay {...p} className={twMerge(stylesDialogOverlay, className)} />;
};

const stylesDialogContent = cva(
  "absolute z-50 animate-in border border-ui-bd bg-ui-bg p-6 shadow duration-100 fade-in",
  {
    variants: {
      align: {
        left: "left-0 rounded-r border-l-0 slide-in-from-left-4",
        right: "right-0 rounded-l border-r-0 slide-in-from-right-4",
        bottom: "bottom-0 w-full rounded-t border-x-0 border-b-0 pb-10 slide-in-from-bottom-4",
        center:
          "top-0 right-0 bottom-0 left-0 m-auto h-fit max-w-md place-items-center rounded zoom-in-[96%] *:w-full",
      },
    },
    defaultVariants: {
      align: "center",
    },
    compoundVariants: [
      {
        align: ["left", "right"],
        className: "top-0 h-full max-w-sm min-w-sm border-y-0",
      },
    ],
  },
);

/**
 * @name DialogContent
 *
 * Dialog panel with alignment and card styling.
 */

export const DialogContent = ({
  align,
  className,
  ...p
}: RadixDialog.DialogContentProps & VariantProps<typeof stylesDialogContent>) => {
  return (
    <RadixDialog.Content {...p} className={twMerge(stylesDialogContent({ align }), className)} />
  );
};
