import { Button } from "@notedeck/components/core/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@notedeck/components/core/tooltip";
import { useReactFlow } from "@xyflow/react";
import { StickyNotePlusIcon } from "lucide-react";

import { canvasServices } from "#/data/services-canvas";

const label = "Add Note";

export const AddNote = () => {
  const { screenToFlowPosition } = useReactFlow();

  const createNewNote = () => {
    const size = {
      width: 400,
      height: 200,
    };

    const center = screenToFlowPosition({
      x: window.innerWidth / 2 - size.width / 2,
      y: window.innerHeight / 2 - size.height / 2,
    });

    void canvasServices.note.create({
      content: {
        type: "sans",
        color: "yellow",
        prose: "",
        ghost: false,
      },
      position: {
        ...size,
        ...center,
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
