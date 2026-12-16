import { PopoverPortal } from "@radix-ui/react-popover";
import { useReactFlow } from "@xyflow/react";
import { CheckIcon, CodeIcon, CopyIcon, EllipsisIcon, GhostIcon, TrashIcon } from "lucide-react";

import { Button } from "#/components/elements/button";
import { Icon } from "#/components/elements/icon";
import { Popover, PopoverContent, PopoverTrigger } from "#/components/elements/popover";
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
      icon: <GhostIcon />,
      label: "Ghost",
      action: () =>
        handleNoteModify({
          content: { ghost: !p.data.content.ghost },
        }),
      isActive: p.data.content.ghost === true,
      isDestructive: false,
    },
    {
      icon: <CodeIcon />,
      label: "Monospace",
      action: () =>
        handleNoteModify({
          content: { type: p.data.content.type === "mono" ? "sans" : "mono" },
        }),
      isActive: p.data.content.type === "mono",
      isDestructive: false,
    },
    {
      icon: <CopyIcon />,
      label: "Duplicate",
      action: () => handleNoteDuplicate(),
      isActive: false,
      isDestructive: false,
    },
    {
      icon: <TrashIcon />,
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
          icon={
            <Icon>
              <EllipsisIcon />
            </Icon>
          }
          variant="ghost"
          aria-label="Menu"
          onClick={p.handleBringForwards}
          className="rounded-none rounded-tr border-none hover:bg-base-600/20! active:bg-base-600/40! aria-expanded:bg-base-600/20!"
        />
      </PopoverTrigger>
      <PopoverPortal>
        <PopoverContent align="end" alignOffset={6} sideOffset={6} className="flex flex-col p-1">
          {menuItems.map((menuItem) => (
            <Button
              key={menuItem.label}
              icon={<Icon>{menuItem.icon}</Icon>}
              variant="ghost"
              onClick={menuItem.action}
              className={`h-8 min-h-8 ${menuItem.isDestructive && "text-red-600 dark:text-red-500 [&>svg]:text-red-600 [&>svg]:dark:text-red-500"}`}
            >
              <>
                <span className="mr-auto">{menuItem.label}</span>
                {menuItem.isActive && (
                  <Icon>
                    <CheckIcon className="text-accent-700 dark:text-accent-500" />
                  </Icon>
                )}
              </>
            </Button>
          ))}
        </PopoverContent>
      </PopoverPortal>
    </Popover>
  );
};
