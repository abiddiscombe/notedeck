import { Button } from "@notedeck/components/core/button";
import { Icon } from "@notedeck/components/core/icon";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@notedeck/components/core/popover";
import { useReactFlow } from "@xyflow/react";
import { CheckIcon, CodeIcon, CopyIcon, EllipsisIcon, GhostIcon, TrashIcon } from "lucide-react";

import type { CanvasNoteModel } from "#/data/models.ts";
import { canvasServices } from "#/data/services-canvas";

export const CanvasNoteMenu = (
  p: React.HTMLAttributes<HTMLDivElement> & {
    data: CanvasNoteModel;
    handleBringForwards: VoidFunction;
  },
) => {
  const { screenToFlowPosition } = useReactFlow();

  const handleNoteDelete = () => {
    void canvasServices.note.delete(p.data.id);
  };

  const handleNoteModify = (updates: Parameters<typeof canvasServices.note.update>[1]) => {
    void canvasServices.note.update(p.data.id, updates);
  };

  const handleNoteDuplicate = () => {
    const position = p.data.position;
    const viewportBottomRight = screenToFlowPosition({
      x: window.innerWidth,
      y: window.innerHeight,
    });
    const tooWide = position.x + position.width + 20 > viewportBottomRight.x;
    const tooTall = position.y + position.height + 120 > viewportBottomRight.y;

    void canvasServices.note.create({
      position: {
        x: position.x + (tooWide ? -20 : 20),
        y: position.y + (tooTall ? -20 : 20),
        width: position.width,
        height: position.height,
      },
      content: p.data.content,
    });
  };

  const menuItems = [
    {
      icon: GhostIcon,
      label: "Ghost",
      action: () =>
        handleNoteModify({
          content: { ghost: !p.data.content.ghost },
        }),
      isActive: p.data.content.ghost === true,
      isDestructive: false,
    },
    {
      icon: CodeIcon,
      label: "Monospace",
      action: () =>
        handleNoteModify({
          content: { type: p.data.content.type === "mono" ? "sans" : "mono" },
        }),
      isActive: p.data.content.type === "mono",
      isDestructive: false,
    },
    {
      icon: CopyIcon,
      label: "Duplicate",
      action: () => handleNoteDuplicate(),
      isActive: false,
      isDestructive: false,
    },
    {
      icon: TrashIcon,
      label: "Delete",
      action: () => handleNoteDelete(),
      isActive: false,
      isDestructive: true,
    },
  ];

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          icon={EllipsisIcon}
          size="sm"
          variant="ghost"
          aria-label="Note Menu"
          onClick={p.handleBringForwards}
        />
      </PopoverTrigger>
      <PopoverContent align="end" className="flex min-w-46 flex-col p-1">
        {menuItems.map((menuItem) => (
          <PopoverClose asChild key={menuItem.label}>
            <Button
              icon={menuItem.icon}
              variant="ghost"
              width="full"
              destructive={menuItem.isDestructive}
              onClick={menuItem.action}
            >
              <>
                <span className="mr-auto">{menuItem.label}</span>
                {menuItem.isActive && (
                  <Icon>
                    <CheckIcon className="text-ui-accent-fg" />
                  </Icon>
                )}
              </>
            </Button>
          </PopoverClose>
        ))}
      </PopoverContent>
    </Popover>
  );
};
