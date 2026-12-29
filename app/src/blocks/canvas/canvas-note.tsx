import type { Node, NodeProps } from "@xyflow/react";
import { useId, useRef } from "react";
import { twJoin, twMerge } from "tailwind-merge";

import type { CanvasNoteModel } from "#/data/models.ts";
import { canvasServices } from "#/data/services-canvas";
import { noteThemeColors, noteThemes } from "#/utilities/themes";

import { CanvasNoteColor } from "./canvas-note-color";
import { CanvasNoteMenu } from "./canvas-note-menu";

type NoteNode = Node<CanvasNoteModel & Record<string, unknown>, "note">;

export const CanvasNote = (p: NodeProps<NoteNode>) => {
  const textareaId = useId();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleResizeEvent = () => {
    const textarea = textareaRef.current;
    if (!textarea) {
      return;
    }

    // getBoundingClientRect includes React Flow's zoom transform; offsets stay in flow units.
    const posW = textarea.offsetWidth;
    const posH = textarea.offsetHeight;
    if (
      Math.abs(posW - p.data.position.width) <= 1 &&
      Math.abs(posH - p.data.position.height) <= 1
    ) {
      return;
    }

    void canvasServices.note.update(p.data.id, {
      position: { width: posW, height: posH },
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
    <article className={twJoin(theme, "group overflow-hidden rounded-lg")}>
      <label className="sr-only" htmlFor={textareaId}>
        Note Content
      </label>
      <div className="flex items-center gap-1 p-1">
        <button
          aria-label="Reposition Note"
          onMouseDown={() => handleBringForwards()}
          className={twJoin(
            "grow cursor-grab self-stretch",

            /** React Flow Handle Target */
            "handle",
          )}
        />
        <CanvasNoteColor handleBringForwards={handleBringForwards} data={p.data} />
        <CanvasNoteMenu handleBringForwards={handleBringForwards} data={p.data} />
      </div>
      <textarea
        id={textareaId}
        ref={textareaRef}
        onBlur={(event) => {
          const prose = event.currentTarget.value;
          if (prose !== p.data.content.prose) {
            void canvasServices.note.update(p.data.id, {
              content: { prose },
            });
          }
        }}
        onClick={() => handleBringForwards()}
        onMouseUp={handleResizeEvent}
        defaultValue={p.data.content.prose}
        style={{
          width: p.data.position.width,
          height: p.data.position.height,
        }}
        className={twMerge(
          "mx-0.5 mt-2",
          "scrollbar-gutter-0 scrollbar-thumb-app-flow-fg focus:outline-0",
          "nodrag nowheel min-h-[2.6em] min-w-[16em] resize-none overflow-y-auto overscroll-contain rounded bg-white/0 p-2 font-medium! group-hover:resize",
          p.data.content.type === "mono" && "font-mono! text-sm!",
        )}
      />
    </article>
  );
};
