import { Button } from "@notedeck/components/core/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@notedeck/components/core/tooltip";
import { useReactFlow } from "@xyflow/react";
import { StickyNotePlusIcon } from "lucide-react";

import { canvasServices } from "#/data/services-canvas";

const label = "Add Note";

export const AddNote = () => {
  const { screenToFlowPosition } = useReactFlow();

  const createNewNote = () => {
    const width = 400;
    const estimatedHeight = 80;

    const center = screenToFlowPosition({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

    void canvasServices.note.create({
      content: {
        size: 1,
        color: "yellow",
        prose: "",
        ghost: false,
      },
      position: {
        x: center.x - width / 2,
        y: center.y - estimatedHeight / 2,
        width,
      },
    });
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          icon={StickyNotePlusIcon}
          variant="primary"
          aria-label={label}
          className="mr-1.5"
          onClick={() => createNewNote()}
        />
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
};
