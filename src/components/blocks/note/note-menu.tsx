import { useReactFlow } from "@xyflow/react";
import { CheckIcon, CodeIcon, CopyIcon, EllipsisIcon, TrashIcon } from "lucide-react";

import { Button } from "#/components/elements/button";
import { Icon } from "#/components/elements/icon";
import { Popover, PopoverContent, PopoverTrigger } from "#/components/elements/popover";
import type { Note, NoteUpdate } from "#/data/models.ts";
import { noteServices } from "#/data/services.ts";
import { themes } from "#/utilities/themes";

import { NoteMenuTheme } from "./note-menu-theme";

export const NoteMenu = (
  p: React.HTMLAttributes<HTMLDivElement> & {
    data: Note;
    handleBringForwards: VoidFunction;
  },
) => {
  const { screenToFlowPosition } = useReactFlow();

  const handleNoteDelete = () => {
    void noteServices.delete(p.data.id);
  };

  const handleNoteModify = (updates: NoteUpdate) => {
    void noteServices.update(p.data.id, updates);
  };

  const handleNoteDuplicate = () => {
    const position = p.data.position;
    const viewportBottomRight = screenToFlowPosition({
      x: window.innerWidth,
      y: window.innerHeight,
    });
    const tooWide = position.x + position.width + 20 > viewportBottomRight.x;
    const tooTall = position.y + position.height + 120 > viewportBottomRight.y;

    void noteServices.create({
      position: {
        x: position.x + (tooWide ? -20 : 20),
        y: position.y + (tooTall ? -20 : 20),
        width: position.width,
        height: position.height,
      },
      theme: p.data.theme,
      content: p.data.content,
    });
  };

  const menuThemes = Object.keys(themes);

  const menuItems = [
    {
      icon: <CodeIcon />,
      label: "Monospace",
      action: () =>
        handleNoteModify({
          content: { monospace: !p.data.content.monospace },
        }),
      isActive: p.data.content.monospace,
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
      <PopoverContent align="end" alignOffset={6} sideOffset={6} className="flex flex-col p-1">
        <div className="flex gap-2.5 p-1">
          {menuThemes.map((menuTheme) => (
            <NoteMenuTheme
              key={menuTheme}
              onClick={() => handleNoteModify({ theme: menuTheme })}
              themeId={menuTheme}
              themeIsActive={menuTheme === p.data.theme}
            />
          ))}
        </div>
        <hr className="my-1 border-base-200 dark:border-base-500" />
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
    </Popover>
  );
};
