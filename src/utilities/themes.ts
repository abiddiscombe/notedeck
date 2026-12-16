import { cva } from "class-variance-authority";

export const noteThemes = cva("", {
  variants: {
    ghost: {
      true: "hover:backdrop-blur-sm not-hover:[&>div>button]:opacity-0",
      false:
        "backdrop-blur-sm shadow-lg hover:shadow-md focus:shadow-md transition-shadow duration-150",
    },
    color: {
      blue: null,
      pink: null,
      green: null,
      yellow: null,
      purple: null,
      neutral: null,
    },
  },
  defaultVariants: {
    ghost: false,
    color: "blue",
  },
  compoundVariants: [
    {
      ghost: true,
      color: "blue",
      className: [
        "[&>textarea]:text-sky-800 [&>textarea]:dark:text-sky-400",
        "hover:[&>textarea]:text-sky-800 hover:[&>textarea]:dark:text-sky-200",
        "hover:bg-sky-200/70 hover:dark:bg-sky-950/50",
        "hover:[&>div]:bg-sky-300/50 hover:dark:[&>div]:bg-sky-950",
      ],
    },
    {
      ghost: false,
      color: "blue",
      className: [
        "text-sky-800 dark:text-sky-100",
        "bg-sky-200/70 dark:bg-sky-700/50",
        "[&>div]:bg-sky-300/50 dark:[&>div]:bg-sky-600/50",
      ],
    },
    {
      ghost: true,
      color: "pink",
      className: [
        "[&>textarea]:text-pink-800 [&>textarea]:dark:text-pink-400",
        "hover:[&>textarea]:text-pink-800 hover:[&>textarea]:dark:text-pink-200",
        "hover:bg-pink-200/70 hover:dark:bg-pink-950/50",
        "hover:[&>div]:bg-pink-300/50 hover:dark:[&>div]:bg-pink-950",
      ],
    },
    {
      ghost: false,
      color: "pink",
      className: [
        "text-pink-800 dark:text-pink-100",
        "bg-pink-200/70 dark:bg-pink-700/50",
        "[&>div]:bg-pink-300/50 dark:[&>div]:bg-pink-600/50",
      ],
    },
    {
      ghost: true,
      color: "green",
      className: [
        "[&>textarea]:text-green-800 [&>textarea]:dark:text-green-400",
        "hover:[&>textarea]:text-green-800 hover:[&>textarea]:dark:text-green-200",
        "hover:bg-green-200/70 hover:dark:bg-green-950/50",
        "hover:[&>div]:bg-green-300/50 hover:dark:[&>div]:bg-green-950",
      ],
    },
    {
      ghost: false,
      color: "green",
      className: [
        "text-green-800 dark:text-green-100",
        "bg-green-200/70 dark:bg-green-700/50",
        "[&>div]:bg-green-300/50 dark:[&>div]:bg-green-600/50",
      ],
    },
    {
      ghost: true,
      color: "yellow",
      className: [
        "[&>textarea]:text-amber-800 [&>textarea]:dark:text-amber-400",
        "hover:[&>textarea]:text-amber-800 hover:[&>textarea]:dark:text-amber-200",
        "hover:bg-amber-200/70 hover:dark:bg-amber-950/50",
        "hover:[&>div]:bg-amber-300/50 hover:dark:[&>div]:bg-amber-950",
      ],
    },
    {
      ghost: false,
      color: "yellow",
      className: [
        "text-amber-800 dark:text-amber-100",
        "bg-amber-200/70 dark:bg-amber-700/50",
        "[&>div]:bg-amber-300/50 dark:[&>div]:bg-amber-600/50",
      ],
    },
    {
      ghost: true,
      color: "purple",
      className: [
        "[&>textarea]:text-purple-800 [&>textarea]:dark:text-purple-400",
        "hover:[&>textarea]:text-purple-800 hover:[&>textarea]:dark:text-purple-200",
        "hover:bg-purple-200/70 hover:dark:bg-purple-950/50",
        "hover:[&>div]:bg-purple-300/50 hover:dark:[&>div]:bg-purple-950",
      ],
    },
    {
      ghost: false,
      color: "purple",
      className: [
        "text-purple-800 dark:text-purple-100",
        "bg-purple-200/70 dark:bg-purple-700/50",
        "[&>div]:bg-purple-300/50 dark:[&>div]:bg-purple-600/50",
      ],
    },
    {
      ghost: true,
      color: "neutral",
      className: [
        "[&>textarea]:text-base-800 [&>textarea]:dark:text-base-400",
        "hover:[&>textarea]:text-base-800 hover:[&>textarea]:dark:text-base-200",
        "hover:bg-base-200/70 hover:dark:bg-base-950/50",
        "hover:[&>div]:bg-base-300/50 hover:dark:[&>div]:bg-base-950",
      ],
    },
    {
      ghost: false,
      color: "neutral",
      className: [
        "text-base-800 dark:text-base-100",
        "bg-base-200/70 dark:bg-base-700/50",
        "[&>div]:bg-base-300/50 dark:[&>div]:bg-base-600/50",
      ],
    },
  ],
});

export const noteThemeColors = [
  {
    key: "blue",
    name: "Blue",
    demo: "bg-sky-600 dark:bg-sky-600",
  },
  {
    key: "pink",
    name: "Pink",
    demo: "bg-pink-600 dark:bg-pink-600",
  },
  {
    key: "green",
    name: "Green",
    demo: "bg-green-600 dark:bg-green-600",
  },
  {
    key: "yellow",
    name: "Yellow",
    demo: "bg-amber-600 dark:bg-amber-600",
  },
  {
    key: "purple",
    name: "Purple",
    demo: "bg-purple-600 dark:bg-purple-600",
  },
  {
    key: "neutral",
    name: "Neutral",
    demo: "bg-neutral-600 dark:bg-neutral-600",
  },
] as const;
