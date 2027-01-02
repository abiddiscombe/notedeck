import type { Node, NodeProps } from "@xyflow/react";
import { twJoin } from "tailwind-merge";

import type { CanvasNoteModel } from "#/data/models.ts";
import { canvasServices } from "#/data/services-canvas";
import { noteThemeColors, noteThemes } from "#/utilities/themes";

import { CanvasNoteMenu } from "./canvas-note-menu";
import { CanvasNoteProse } from "./canvas-note-prose";

type NoteNode = Node<CanvasNoteModel & Record<string, unknown>, "note">;

export const CanvasNote = (p: NodeProps<NoteNode>) => {
  const handleMoveByKeyboard = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const movements = {
      ArrowDown: { x: 0, y: 10 },
      ArrowLeft: { x: -10, y: 0 },
      ArrowRight: { x: 10, y: 0 },
      ArrowUp: { x: 0, y: -10 },
    } as const;
    const movement = movements[event.key as keyof typeof movements];

    if (!movement) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    void canvasServices.note.update(p.data.id, {
      position: {
        x: p.data.position.x + movement.x,
        y: p.data.position.y + movement.y,
      },
    });
  };

  const handleBringForwards = async () => {
    const highestId = await canvasServices.note.getTopZIndex();
    if (highestId !== p.data.position.z) {
      void canvasServices.note.update(p.data.id, {
        position: { z: highestId + 1 },
      });
    }
  };

  const noteColor =
    noteThemeColors.find((color) => color.key === p.data.content.color)?.key ?? "neutral";

  const theme = noteThemes({ ghost: p.data.content.ghost, color: noteColor });

  return (
    <article className={twJoin(theme, "group isolate rounded-lg")}>
      <div className="relative z-100 flex items-center gap-1 rounded-t-lg p-1">
        <button
          type="button"
          aria-label="Move note with arrow keys or drag"
          aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight"
          onMouseDown={() => handleBringForwards()}
          onKeyDown={handleMoveByKeyboard}
          className={twJoin(
            "grow cursor-grab self-stretch focus-visible:outline-2 focus-visible:outline-ui-accent-fg",

            /** React Flow Handle Target */
            "handle",
          )}
        />
        <CanvasNoteMenu data={p.data} handleBringForwards={handleBringForwards} />
      </div>
      <CanvasNoteProse data={p.data} handleBringForwards={handleBringForwards} />
    </article>
  );
};
