import type { Node, NodeProps } from "@xyflow/react";
import { twJoin } from "tailwind-merge";

import type { CanvasNoteModel } from "#/data/models.ts";
import { canvasServices } from "#/data/services-canvas";
import { noteThemeColors, noteThemes } from "#/utilities/themes";

import { CanvasNoteMenu } from "./canvas-note-menu";
import { CanvasNoteProse } from "./canvas-note-prose";

type NoteNode = Node<CanvasNoteModel & Record<string, unknown>, "note">;

export const CanvasNote = (p: NodeProps<NoteNode>) => {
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
      <nav className="relative z-100 flex items-center gap-1 rounded-t-lg p-1">
        <button
          aria-label="Reposition Note"
          onMouseDown={() => handleBringForwards()}
          className={twJoin(
            "grow cursor-grab self-stretch",

            /** React Flow Handle Target */
            "handle",
          )}
        />
        <CanvasNoteMenu data={p.data} handleBringForwards={handleBringForwards} />
      </nav>
      <CanvasNoteProse data={p.data} handleBringForwards={handleBringForwards} />
    </article>
  );
};
