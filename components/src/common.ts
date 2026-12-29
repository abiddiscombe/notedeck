import { cva } from "class-variance-authority";

export const commonSize = {
  text: {
    sm: "text-sm",
    md: "text-base",
  },
  internal: {
    sm: "size-3",
    md: "size-3.5",
  },
  external: {
    sm: "h-6 min-w-6",
    md: "h-8 min-w-8",
  },
} as const;

export const commonStylesCard = cva("rounded-ui-card border border-ui-bd bg-ui-card", {
  variants: {
    shadow: {
      true: "shadow-xs",
      false: null,
    },
  },
  defaultVariants: {
    shadow: false,
  },
});

export const commonStylesIcon = cva("shrink-0", {
  variants: {
    size: {
      sm: commonSize.internal.sm,
      md: commonSize.internal.md,
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export const commonStylesSpinner = cva(
  "animate-spin rounded-full border-transparent border-r-ui-accent-fg",
  {
    variants: {
      size: {
        sm: [commonSize.internal.sm, "border-2"],
        md: [commonSize.internal.md, "border-2"],
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export const commonStylesButton = cva(
  "flex shrink-0 items-center rounded-ui-form border text-nowrap select-none hover:duration-100",
  {
    variants: {
      size: {
        sm: [commonSize.text.sm, commonSize.external.sm, "gap-2 px-2"],
        md: [commonSize.text.md, commonSize.external.md, "gap-3 px-3"],
      },
      width: {
        auto: "justify-center",
        full: "w-full justify-start text-left",
      },
      variant: {
        ghost: null,
        primary: null,
        secondary: null,
      },
      destructive: {
        true: null,
        false: null,
      },
      disabled: {
        true: "cursor-not-allowed text-ui-fg-muted [&>svg]:text-ui-fg-muted",
        false: "cursor-pointer",
      },
      ignoreSelected: {
        true: null,
        false: null,
      },
    },
    defaultVariants: {
      size: "md",
      width: "auto",
      variant: "secondary",
      destructive: false,
      disabled: false,
      ignoreSelected: false,
    },
    compoundVariants: [
      {
        variant: "ghost",
        disabled: true,
        className: "border-transparent bg-transparent",
      },
      {
        variant: ["primary", "secondary"],
        disabled: true,
        className: [
          "border-ui-form-bd",
          "bg-[repeating-linear-gradient(-45deg,var(--color-ui-form-bg)_0_4px,var(--color-ui-bg)_6px_10px)]",
        ],
      },
      {
        variant: "ghost",
        disabled: false,
        destructive: false,
        className: [
          "text-ui-fg [&>svg]:text-ui-fg",
          "hover:bg-ui-form-bg-hvr active:bg-ui-form-bg-act",
          "border-transparent",
        ],
      },
      {
        variant: "ghost",
        disabled: false,
        destructive: true,
        className: [
          "text-ui-destructive-fg [&>svg]:text-ui-destructive-fg",
          "hover:bg-ui-form-bg-hvr active:bg-ui-form-bg-act",
          "border-transparent",
        ],
      },
      {
        variant: "ghost",
        disabled: false,
        destructive: false,
        ignoreSelected: false,
        className: [
          "not-active:aria-selected:bg-ui-form-bg-hvr",
          "not-active:aria-[current]:bg-ui-form-bg-hvr",
          "not-active:data-[state=open]:bg-ui-form-bg-hvr",
        ],
      },
      {
        variant: "ghost",
        disabled: false,
        destructive: true,
        ignoreSelected: false,
        className: [
          "not-active:aria-selected:bg-ui-destructive-bg-act",
          "not-active:data-[state=open]:bg-ui-destructive-bg-hvr",
        ],
      },
      {
        variant: "primary",
        disabled: false,
        destructive: false,
        className: [
          "text-white [&>svg]:text-white",
          "bg-ui-accent-bg hover:bg-ui-accent-bg-hvr active:bg-ui-accent-bg-act",
          "border-ui-accent-bd hover:border-ui-accent-bd-hvr active:border-ui-accent-bd-act",
        ],
      },
      {
        variant: "primary",
        disabled: false,
        destructive: true,
        className: [
          "text-white [&>svg]:text-white",
          "bg-ui-destructive-bg hover:bg-ui-destructive-bg-hvr active:bg-ui-destructive-bg-act",
          "border-ui-destructive-bd hover:border-ui-destructive-bd-hvr active:border-ui-destructive-bd-act",
        ],
      },
      {
        variant: "primary",
        disabled: false,
        destructive: false,
        ignoreSelected: false,
        className: [
          "not-active:data-[state=open]:border-ui-accent-bd-hvr not-active:data-[state=open]:bg-ui-accent-bg-hvr",
          "aria-pressed:bg-ui-accent-bg-hvr aria-selected:bg-ui-accent-bg-hvr aria-[current]:bg-ui-accent-bg-hvr",
          "aria-pressed:border-ui-accent-bd-hvr aria-selected:border-ui-accent-bd-hvr aria-[current]:border-ui-accent-bd-hvr",
        ],
      },
      {
        variant: "primary",
        disabled: false,
        destructive: true,
        ignoreSelected: false,
        className: [
          "not-active:data-[state=open]:border-ui-destructive-bd-hvr not-active:data-[state=open]:bg-ui-destructive-bg-hvr",
          "aria-pressed:bg-ui-destructive-bg-hvr aria-selected:bg-ui-destructive-bg-hvr aria-[current]:bg-ui-destructive-bg-hvr",
          "aria-pressed:border-ui-destructive-bd-hvr aria-selected:border-ui-destructive-bd-hvr aria-[current]:border-ui-destructive-bd-hvr",
        ],
      },
      {
        variant: "secondary",
        disabled: false,
        destructive: false,
        className: [
          "text-ui-fg [&>svg]:text-ui-fg",
          "bg-ui-form-bg hover:bg-ui-form-bg-hvr active:bg-ui-form-bg-act",
          "border-ui-form-bd hover:border-ui-form-bd-hvr active:border-ui-form-bd-hvr",
        ],
      },
      {
        variant: "secondary",
        disabled: false,
        destructive: true,
        className: [
          "text-ui-destructive-fg [&>svg]:text-ui-destructive-fg",
          "bg-ui-form-bg hover:bg-ui-form-bg-hvr active:bg-ui-form-bg-act",
          "active:border-ui-form-bd-act border-ui-form-bd hover:border-ui-form-bd-hvr",
        ],
      },
      {
        variant: "secondary",
        disabled: false,
        destructive: false,
        ignoreSelected: false,
        className: [
          "not-active:data-[state=open]:border-ui-form-bd-hvr not-active:data-[state=open]:bg-ui-form-bg-hvr",
          "not-active:data-[state=open]:[&>svg]:text-ui-fg",
          "aria-pressed:bg-ui-form-bg-hvr aria-selected:bg-ui-form-bg-hvr aria-[current]:bg-ui-form-bg-hvr",
          "aria-pressed:border-ui-form-bd-hvr aria-selected:border-ui-form-bd-hvr aria-[current]:border-ui-form-bd-hvr",
          "aria-pressed:[&>svg]:text-ui-fg aria-selected:[&>svg]:text-ui-fg aria-[current]:[&>svg]:text-ui-fg",
        ],
      },
      {
        variant: "secondary",
        disabled: false,
        destructive: true,
        ignoreSelected: false,
        className: [
          "not-active:data-[state=open]:border-ui-destructive-bd-hvr not-active:data-[state=open]:bg-ui-form-bg-hvr",
          "aria-pressed:bg-ui-form-bg-hvr aria-selected:bg-ui-form-bg-hvr aria-[current]:bg-ui-form-bg-hvr",
          "aria-pressed:border-ui-destructive-bd-hvr aria-selected:border-ui-destructive-bd-hvr aria-[current]:border-ui-destructive-bd-hvr",
        ],
      },
    ],
  },
);
