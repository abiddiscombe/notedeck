import { PopoverPortal } from "@radix-ui/react-popover";
import { CheckIcon, PaletteIcon } from "lucide-react";
import { useState } from "react";
import { twJoin } from "tailwind-merge";

import { Button } from "#/components/elements/button";
import { Icon } from "#/components/elements/icon";
import { Popover, PopoverContent, PopoverTrigger } from "#/components/elements/popover";
import type { CanvasNoteModel } from "#/data/models";
import { canvasServices } from "#/data/services-canvas";
import { noteThemeColors } from "#/utilities/themes";

export const CanvasNoteColor = (p: { data: CanvasNoteModel; handleBringForwards: () => void }) => {
  const [open, setOpen] = useState(false);
  const selectedColor =
    noteThemeColors.find((color) => color.key === p.data.content.color) ?? noteThemeColors[5];

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          icon={
            <Icon>
              <PaletteIcon />
            </Icon>
          }
          variant="ghost"
          aria-label={`Change note colour. Current colour: ${selectedColor.name}`}
          onClick={p.handleBringForwards}
          className="rounded-none rounded-tr border-none hover:bg-base-600/20! active:bg-base-600/40! aria-expanded:bg-base-600/20!"
        />
      </PopoverTrigger>
      <PopoverPortal>
        <PopoverContent
          align="end"
          side="bottom"
          sideOffset={6}
          className="flex min-w-40 flex-col p-1"
        >
          {noteThemeColors.map((color) => {
            const isSelected = p.data.content.color === color.key;

            return (
              <button
                key={color.key}
                type="button"
                aria-pressed={isSelected}
                className={twJoin(
                  "flex h-9 items-center gap-2 rounded px-2 text-left text-sm text-base-800 dark:text-base-100",
                )}
                onClick={() => {
                  void canvasServices.note.update(p.data.id, {
                    content: { color: color.key },
                  });
                  setOpen(false);
                }}
              >
                <span
                  aria-hidden="true"
                  className={twJoin("size-4 shrink-0 rounded", color.demo)}
                />
                <span>{color.name}</span>
                {isSelected && <CheckIcon size={16} className="ml-auto" aria-hidden="true" />}
              </button>
            );
          })}
        </PopoverContent>
      </PopoverPortal>
    </Popover>
  );
};
