import { Fragment } from "react";
import { twMerge } from "tailwind-merge";

export const KeyboardShortcut = ({
  chars,
  className,
  ...p
}: React.ComponentProps<"span"> & { chars: string[] }) => (
  <span className={twMerge("whitespace-nowrap text-ui-fg-muted", className)} {...p}>
    {chars.map((char, index) => (
      <Fragment key={index}>
        {index > 0 && " + "}
        <kbd className="rounded border border-ui-bd bg-ui-card px-1 font-mono text-sm leading-[inherit] shadow-2xs">
          {char}
        </kbd>
      </Fragment>
    ))}
  </span>
);
