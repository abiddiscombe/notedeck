import { Button } from "@notedeck/components/core/button";
import { Icon } from "@notedeck/components/core/icon";
import {
  Popover,
  PopoverContent,
  PopoverPortal,
  PopoverTrigger,
} from "@notedeck/components/core/popover";
import { CheckIcon, PaletteIcon } from "lucide-react";
import { useState } from "react";
import { twJoin } from "tailwind-merge";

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
          icon={PaletteIcon}
          size="sm"
          variant="ghost"
          aria-label={`Change note colour. Current colour: ${selectedColor.name}`}
          onClick={p.handleBringForwards}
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
              <Button
                key={color.key}
                width="full"
                variant="ghost"
                aria-pressed={isSelected}
                onClick={() => {
                  void canvasServices.note.update(p.data.id, {
                    content: { color: color.key },
                  });
                  setOpen(false);
                }}
              >
                <span
                  aria-hidden="true"
                  className={twJoin("size-3 shrink-0 rounded", color.demo)}
                />
                <span className="grow">{color.name}</span>
                {isSelected && (
                  <Icon size="sm" aria-hidden>
                    <CheckIcon />
                  </Icon>
                )}
              </Button>
            );
          })}
        </PopoverContent>
      </PopoverPortal>
    </Popover>
  );
};
