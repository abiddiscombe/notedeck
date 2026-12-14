import { useReactFlow } from "@xyflow/react";
import { PlusIcon } from "lucide-react";

import { Button } from "#/components/elements/button";
import { Icon } from "#/components/elements/icon";
import { noteServices } from "#/data/services.ts";

export const NoteAdd = () => {
  const { screenToFlowPosition } = useReactFlow();

  const createNewNote = () => {
    const center = screenToFlowPosition({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    });

    void noteServices.create({
      theme: "yellow",
      content: {
        prose: "",
        monospace: false,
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
        <Icon>
          <PlusIcon />
        </Icon>
      }
      variant="solid"
      aria-label="Create Note"
      className="mr-1.5 rounded-full"
      onClick={() => createNewNote()}
    >
      Note
    </Button>
  );
};
