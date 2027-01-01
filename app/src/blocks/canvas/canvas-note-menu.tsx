import { Button } from "@notedeck/components/core/button";
import { Icon } from "@notedeck/components/core/icon";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@notedeck/components/core/popover";
import { useReactFlow } from "@xyflow/react";
import { CheckIcon, CopyIcon, EllipsisIcon, GhostIcon, TrashIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { twJoin } from "tailwind-merge";

import type { CanvasNoteModel } from "#/data/models.ts";
import { canvasServices } from "#/data/services-canvas";
import { noteThemeColors } from "#/utilities/themes";

const createSizeIcon =
  (label: string) =>
  ({ className }: { className?: string }) => (
    <span
      aria-hidden="true"
      className={twJoin(
        className,
        "flex items-center justify-center text-[8px] leading-none font-semibold tracking-tighter",
      )}
    >
      {label}
    </span>
  );

const noteSizes = [
  { size: 0, label: "Small", icon: createSizeIcon("SM") },
  { size: 1, label: "Medium", icon: createSizeIcon("MD") },
  { size: 2, label: "Large", icon: createSizeIcon("LG") },
  { size: 3, label: "Extra Large", icon: createSizeIcon("XL") },
] as const;

export const CanvasNoteMenu = (
  p: React.HTMLAttributes<HTMLDivElement> & {
    data: CanvasNoteModel;
    handleBringForwards: VoidFunction;
  },
) => {
  const { screenToFlowPosition } = useReactFlow();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (
        target instanceof Node &&
        !triggerRef.current?.contains(target) &&
        !contentRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown, true);
    return () => document.removeEventListener("pointerdown", handlePointerDown, true);
  }, [isOpen]);

  const handleNoteDelete = () => {
    void canvasServices.note.delete(p.data.id);
  };

  const handleNoteDuplicate = () => {
    const position = p.data.position;

    const viewportBottomRight = screenToFlowPosition({
      x: window.innerWidth,
      y: window.innerHeight,
    });

    const tooWide = position.x + position.width + 20 > viewportBottomRight.x;
    const tooTall = position.y + 120 > viewportBottomRight.y;

    void canvasServices.note.create({
      position: {
        x: position.x + (tooWide ? -20 : 20),
        y: position.y + (tooTall ? -20 : 20),
        width: position.width,
      },
      content: p.data.content,
    });
  };

  const handleNoteModify = (updates: Parameters<typeof canvasServices.note.update>[1]) => {
    void canvasServices.note.update(p.data.id, updates);
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          icon={EllipsisIcon}
          size="sm"
          variant="ghost"
          aria-label="Note Menu"
          ref={triggerRef}
          onClick={p.handleBringForwards}
        />
      </PopoverTrigger>
      <PopoverContent ref={contentRef} align="end" side="bottom" className="flex flex-col p-0">
        <div className="flex border-b border-b-ui-bd p-1">
          {noteThemeColors.map((color) => {
            const isSelected = p.data.content.color === color.key;

            return (
              <PopoverClose asChild key={color.key}>
                <Button
                  key={color.key}
                  size="sm"
                  variant="ghost"
                  aria-pressed={isSelected}
                  className="p-1"
                  onClick={() => {
                    void canvasServices.note.update(p.data.id, {
                      content: { color: color.key },
                    });
                  }}
                >
                  <div
                    aria-hidden="true"
                    className={twJoin("size-3.5 shrink-0 rounded", color.demo)}
                  >
                    {isSelected && (
                      <Icon size="sm" aria-hidden className="m-px text-white *:stroke-3">
                        <CheckIcon />
                      </Icon>
                    )}
                  </div>
                </Button>
              </PopoverClose>
            );
          })}
        </div>
        <div className="flex flex-col border-b border-b-ui-bd p-1">
          {noteSizes.map(({ size, label, icon }) => {
            const isSelected = p.data.content.size === size;

            return (
              <Button
                key={size}
                size="sm"
                icon={icon}
                width="full"
                variant="ghost"
                aria-pressed={isSelected}
                onClick={() => handleNoteModify({ content: { size } })}
              >
                <span className="mr-auto">{label}</span>
                {isSelected && (
                  <Icon>
                    <CheckIcon className="text-ui-accent-fg" />
                  </Icon>
                )}
              </Button>
            );
          })}
        </div>

        <div className="flex flex-col p-1">
          <Button
            size="sm"
            icon={GhostIcon}
            width="full"
            variant="ghost"
            aria-pressed={p.data.content.ghost === true}
            onClick={() => handleNoteModify({ content: { ghost: !p.data.content.ghost } })}
          >
            <span className="mr-auto">Ghost Mode</span>
            {p.data.content.ghost === true && (
              <Icon>
                <CheckIcon className="text-ui-accent-fg" />
              </Icon>
            )}
          </Button>
          <PopoverClose asChild>
            <Button
              size="sm"
              icon={CopyIcon}
              width="full"
              variant="ghost"
              onClick={handleNoteDuplicate}
            >
              <span className="mr-auto">Duplicate</span>
            </Button>
          </PopoverClose>
          <PopoverClose asChild>
            <Button
              size="sm"
              icon={TrashIcon}
              width="full"
              variant="ghost"
              destructive
              onClick={handleNoteDelete}
            >
              <span className="mr-auto">Delete</span>
            </Button>
          </PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  );
};
