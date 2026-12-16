import { useReactFlow } from "@xyflow/react";
import { StickyNotePlusIcon } from "lucide-react";

import { Button } from "#/components/elements/button";
import { Icon } from "#/components/elements/icon";
import { canvasServices } from "#/data/services-canvas";

export const AddNote = () => {
  const { screenToFlowPosition } = useReactFlow();

  const createNewNote = () => {
    const center = screenToFlowPosition({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    });

    void canvasServices.note.create({
      content: {
        type: "sans",
        color: "yellow",
        prose: "",
        ghost: false,
      },
      position: {
        x: center.x + 200,
        y: center.y + 100,
        width: 400,
        height: 200,
      },
    });
  };

  return (
    <Button
      icon={
        <Icon size="md">
          <StickyNotePlusIcon />
        </Icon>
      }
      variant="solid"
      aria-label="Add Note"
      className="mr-1.5 rounded-full"
      onClick={() => createNewNote()}
    />
  );
};
