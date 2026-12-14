import type { Node, NodeProps } from "@xyflow/react";
import { useId, useRef } from "react";
import { twJoin, twMerge } from "tailwind-merge";

import type { Note as _Note } from "#/data/models.ts";
import { noteServices } from "#/data/services.ts";
import { themes } from "#/utilities/themes";

import { NoteMenu } from "./note-menu";

type NoteNode = Node<_Note & Record<string, unknown>, "note">;

export const Note = (p: NodeProps<NoteNode>) => {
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

    void noteServices.update(p.data.id, {
      position: { width: posW, height: posH },
    });
  };

  const handleBringForwards = async () => {
    const highestId = await noteServices.getTopZIndex();
    if (highestId !== p.data.position.z) {
      void noteServices.update(p.data.id, {
        position: { z: highestId + 1 },
      });
    }
  };

  const theme = themes[p.data.theme || "yellow"];

  return (
    <article className={twJoin(theme.note, "rounded-lg shadow-sm overflow-hidden")}>
      <div className="flex items-stretch">
        <button
          aria-label="Reposition Note"
          onMouseDown={() => handleBringForwards()}
          className={twJoin(
            "grow cursor-grab px-2",

            /** React Flow Handle Target */
            "handle",
          )}
        />
        <NoteMenu handleBringForwards={handleBringForwards} data={p.data} />
      </div>
      <label className="hidden" htmlFor={textareaId}>
        Note Content
      </label>
      <textarea
        id={textareaId}
        ref={textareaRef}
        onChange={(event) =>
          noteServices.update(p.data.id, {
            content: { prose: event.currentTarget.value },
          })
        }
        onClick={() => handleBringForwards()}
        onMouseUp={handleResizeEvent}
        placeholder="Click here to edit this note."
        defaultValue={p.data.content.prose}
        style={{
          width: p.data.position.width,
          height: p.data.position.height,
        }}
        className={twMerge(
          "nodrag min-h-[2.6em] min-w-[16em] resize bg-white/0 p-2 font-medium! text-base-950 dark:text-base-100",
          p.data.content.monospace && "font-mono! text-sm!",
        )}
      />
    </article>
  );
};
